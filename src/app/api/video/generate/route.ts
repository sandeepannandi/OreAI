import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // --- RATE LIMITING CHECK ---
        const sixtySecondsAgo = new Date(Date.now() - 60000).toISOString();
        const { count, error: countError } = await supabase
            .from("rate_limits")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id)
            .eq("identifier", "video_gen")
            .gte("created_at", sixtySecondsAgo);

        if (countError) {
            console.error("Rate limit check error:", countError);
        } else if (count !== null && count >= 5) {
            return NextResponse.json({ 
                error: "Too many requests", 
                details: "You have reached the rate limit (5/min). Please wait a minute." 
            }, { status: 429 });
        }

        // Log the current request
        await supabase.from("rate_limits").insert({
            user_id: user.id,
            identifier: "video_gen"
        });

        const body = await req.json();
        const { prompt, brandData, selectedImages, referenceCode, referencePrompt, duration, dimensions, teamId } = body;
        const finalDuration = duration || 300;
        const targetDimension = dimensions || "Widescreen (16:9)";

        // --- CREDIT CALCULATION & DEDUCTION ---
        let timeCredits = 1;
        if (finalDuration >= 1800) timeCredits = 3;       // 1m (Plus)
        else if (finalDuration >= 900) timeCredits = 2;    // 30s (Starter)
        else timeCredits = 1;                              // 5s/10s/15s

        const requiredCredits = Math.max(timeCredits, 1); // Max logic: duration vs base dimension

        // Upfront credit balance check
        let balanceQuery = supabase.from("credit_balances").select("balance");
        if (teamId) {
            balanceQuery = balanceQuery.eq("team_id", teamId);
        } else {
            balanceQuery = balanceQuery.eq("user_id", user.id).is("team_id", null);
        }

        const { data: balanceData, error: balanceError } = await balanceQuery.single();
        const currentBalance = balanceData?.balance ?? 0;

        if (balanceError || currentBalance < requiredCredits) {
            console.error("Upfront credit check failed:", balanceError || `Balance ${currentBalance} is less than required ${requiredCredits}`);
            return NextResponse.json({ 
                error: "Insufficient credits", 
                details: "You do not have enough credits to generate this video." 
            }, { status: 402 });
        }
        // --- END CREDIT CHECK ---

        if (!process.env.GROQ_API_KEY) {
            console.error("GROQ_API_KEY is not defined");
            return NextResponse.json({ error: "Groq API key not configured" }, { status: 500 });
        }

        console.log("Generating video with prompt:", prompt, "at dimension:", targetDimension);
        if (referenceCode) console.log("Refinement mode active");
        console.log("Brand context:", brandData?.site_title || brandData?.title);

        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

        // 1. Vision Analysis (if images are present) using Groq
        let imageDescriptions = "";
        if (selectedImages && selectedImages.length > 0) {
            try {
                console.log(`Analyzing ${selectedImages.length} images with Groq Vision...`);
                
                // Construct messages array for vision
                const visionMessages = [
                    {
                        role: "user",
                        content: [
                            { type: "text", text: "Describe these images in detail, focusing on subjects, colors, layout, and mood. Keep descriptions short and technical." },
                            ...selectedImages.map((base64: string) => ({
                                type: "image_url",
                                image_url: { url: base64.startsWith('data:') ? base64 : `data:image/png;base64,${base64}` }
                            }))
                        ]
                    }
                ];

                const visionResponse = await groq.chat.completions.create({
                    model: "meta-llama/llama-4-scout-17b-16e-instruct",
                    messages: visionMessages as any,
                });

                imageDescriptions = visionResponse.choices[0]?.message?.content || "";
                console.log("Groq Vision Analysis complete.");
            } catch (visionError) {
                console.error("Groq Vision Analysis Error:", visionError);
                // Fallback
            }
        }

    const refinementInstruction = referenceCode ? `
## Refinement Mode
You are modifying an existing Remotion component. 
EXISTING CODE:
${referenceCode}

USER REFINEMENT PROMPT: "${prompt}"
` : `
## New Generation
Create a new Remotion component from scratch.
The user prompt is: "${prompt}"
`;

    // Format images for the prompt with strict mapping using TOKENS to avoid 400 errors
    const imagesContext = selectedImages && selectedImages.length > 0 
        ? `\n## Image Assets (STRICT TOKEN MAPPING)
You are provided with ${selectedImages.length} image assets. To avoid payload limits, we use TOKENS. You MUST use the exact TOKEN as the src value.

${selectedImages.map((img: string, i: number) => {
    const assetId = `ASSET_IMAGE_${i + 1}`;
    return `### TOKEN: ${assetId}
- Visual Content (from Vision Analysis): ${imageDescriptions || "Use visual context from description."}
- Usage: To show this image, you MUST use <Img src="${assetId}" />. We will swap this token for the real data during render.`;
}).join('\n\n')}
` : "";

    const skill = body.skill;
    const skillInstructionsMap: Record<string, string> = {
        cinematic: "Always use cinematic camera movements like slow pans and dollies. Focus on high-end lighting with soft shadows. Ensure depth of field is used to emphasize key elements. Aesthetics should feel like high-budget film production.",
        direct_response: "Prioritize a strong visual hook in the first 2 seconds. Use fast cuts and dynamic text overlays. Ensure the Call to Action is highly visible. Optimized for performance marketing and social ads.",
        viral_energy: "Use fast-paced, rhythmic editing styles common on TikTok and Reels. Incorporate dynamic typography transitions. High energy and vibrant motion patterns should be prioritized.",
        minimalist: "Keep layouts extremely clean and uncluttered. Use subtle, slow micro-animations. Emphasize negative space and premium typography. Avoid fast cuts or overwhelming motion.",
        product_spotlight: "Center the product perfectly in every frame. Use macro-style closeups. Lighting should highlight textures and materials. Backgrounds should be clean and non-distracting.",
        documentary: "Use natural, unpolished lighting. Incorporate subtle handheld camera movement for an organic feel. Avoid overly stylized transitions or effects. Focus on authentic storytelling.",
        future_tech: "Use high-contrast lighting with neon accents. Incorporate glitch-style transitions and high-tech digital overlays. Motion should be sharp and calculated.",
        fashion: "Prioritize bold, stylized camera movements. High-contrast black and white or vibrant color grades. Focus on silhouettes and fast, artistic cutting patterns."
    };

    let activeSkillInstruction = "";
    if (skill) {
        if (skill.id === "custom") {
            activeSkillInstruction = skill.customInstructions || "";
        } else {
            activeSkillInstruction = skillInstructionsMap[skill.id] || "";
        }
    }

    const systemPrompt = `
You are a Remotion Video Engine. Output ONLY high-fidelity React code.
## STRICT RULES
- NO CONVERSATION. NO MARKDOWN FENCES. Dont think or reasoning.
- START with imports immediately. Return ONLY pure code.
- ALL sub-components (like Logo, Intro, etc.) MUST be defined within the same output.
- NEVER assume external components exist. If you need a helper, write it.
- TEXT RENDERING: Do NOT use a <Text> component. Use standard HTML tags: <div>, <h1>, <p>, <span> etc.
- ANIMATION: When using \`interpolate\`, ALWAYS ensure \`inputRange\` and \`outputRange\` have at least 2 values (e.g., [0, 1]).
- interpolate: \`outputRange\` MUST contain ONLY numbers (no % or px). To use units, interpolate the number and then template it (e.g., \`\${val}px\`). Use \`interpolateColors\` for hex/rgb.
- SPRING: \`spring\` returns a value from 0 to 1. ALWAYS use it as the first argument in \`interpolate\`.
- USE ASSETS: All images/videos are passed via the 'assets' prop: { logoUrl: string, userImages: string[] }.
- FPS: 30. Use \`const { fps = 30 } = useVideoConfig();\`.

## AVAILABLE LIBRARIES (ONLY)
- 'remotion': (AbsoluteFill, Sequence, Img, useVideoConfig, useCurrentFrame, spring, interpolate, etc.)
- 'gsap': (Extremely precise timelines and complex sequence control)
- '@remotion/shapes': (High-end vector shapes: Star, Triangle, Rect, Circle, etc.)
- '@remotion/lottie': (Lottie component for complex JSON animations)
- 'framer-motion': (motion)
- 'lucide-react': (All Icons)
- 'react': (Common hooks)

## TARGET DIMENSIONS
- Aspect Ratio: ${targetDimension}
- Layout: ${
    targetDimension.includes("9:16") ? "VERTICAL (Mobile Layout). Optimize for portrait viewing. Center elements vertically." :
    targetDimension.includes("1:1") ? "SQUARE. Balanced, centered composition." :
    targetDimension.includes("21:9") ? "ULTRA-WIDE CINEMATIC. Use the vast horizontal space for cinematic depth." :
    targetDimension.includes("4:5") ? "SOCIAL PORTRAIT. Optimize for Instagram/Social feeds." :
    "WIDESCREEN (16:9). Standard horizontal composition."
}

## CONTEXT
- Brand: ${brandData?.site_title || "Modern"} | ${brandData?.tagline || ""}
- Colors: ${brandData?.colors?.join(", ") || "#000000"}
- Aesthetic: ${brandData?.aesthetic || "Premium"}
${imagesContext}

## USER INSTRUCTION
${prompt}

## REFERENCE PATTERN
import { useVideoConfig, spring, useCurrentFrame, AbsoluteFill, Img } from 'remotion';
export default function Scene({ assets }) {
  const { fps = 30 } = useVideoConfig();
  const frame = useCurrentFrame();
  const scale = spring({ frame, fps });
  return <AbsoluteFill style={{ background: '${brandData?.colors?.[0] || "#000"}' }}>
    <Img src={assets.userImages[0]} style={{ transform: \`scale(\${scale})\` }} />
    <Img src={assets.logoUrl} style={{ width: 100, position: 'absolute', top: 40, left: 40 }} />
  </AbsoluteFill>;
}
`;

        try {
            const userMessage = referenceCode 
                ? `REFINEMENT REQUEST: Take the provided code and modify it according to these new instructions: "${prompt}"` 
                : `Generate a new Remotion video component for: "${prompt}". Based on these image descriptions: ${imageDescriptions}`;

            const stream = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: systemPrompt,
                    },
                    {
                        role: "user",
                        content: userMessage,
                    },
                ],
                model: "qwen/qwen3-32b",
                stream: true,
            });

            const encoder = new TextEncoder();
            const readableStream = new ReadableStream({
                async start(controller) {
                    try {
                        for await (const chunk of stream) {
                            const content = chunk.choices[0]?.delta?.content || "";
                            if (content) {
                                controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`));
                            }
                        }

                        // Stream finished successfully! Deduct credits here.
                        const { data: creditResult, error: creditError } = await supabase.rpc('deduct_credits_v2', {
                            p_user_id: user.id,
                            p_team_id: teamId || null,
                            p_brand_id: brandData?.id,
                            p_action: referenceCode ? 'video_refine' : 'video_generate',
                            p_quality_credits: requiredCredits,
                            p_dimension_credits: 0, 
                            p_request_meta: { prompt, dimensions, duration: finalDuration, isRefinement: !!referenceCode }
                        });

                        if (creditError || !creditResult?.success) {
                            console.error("Deferred Video Credit Deduction failed:", creditError || creditResult?.error);
                        } else {
                            console.log("Deferred Video Credit Deduction succeeded.");
                        }

                        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                        controller.close();
                    } catch (streamError: any) {
                        console.error("Streaming error:", streamError);
                        controller.error(streamError);
                    }
                },
            });

            return new Response(readableStream, {
                headers: {
                    "Content-Type": "text/event-stream",
                    "Cache-Control": "no-cache",
                    "Connection": "keep-alive",
                },
            });
        } catch (groqError: any) {
            console.error("Groq API error:", groqError);
            return NextResponse.json({ 
                error: groqError.message || "Groq API error",
                details: groqError.toString()
            }, { status: 500 });
        }
    } catch (error: any) {
        console.error("Video Generation Route Error:", error);
        return NextResponse.json({ error: error.message || "Failed to generate video code" }, { status: 500 });
    }
}
