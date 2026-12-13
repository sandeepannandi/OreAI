import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { VIDEO_TEMPLATES } from "@/lib/video-templates";
import { chargeCredits, getCreditBalance, refundCredits, type CreditCharge } from "@/lib/credits";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    let pendingRefund: { supabase: any; charge: CreditCharge } | null = null;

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
        const { balance: currentBalance, error: balanceError } = await getCreditBalance(supabase, user.id, teamId);

        if (balanceError || currentBalance < requiredCredits) {
            console.error("Upfront credit check failed:", balanceError || `Balance ${currentBalance} is less than required ${requiredCredits}`);
            return NextResponse.json({ 
                error: "Insufficient credits", 
                details: "You do not have enough credits to generate this video." 
            }, { status: 402 });
        }

        // Take the credits before the model call, so the generated code can
        // never reach the user without being paid for. A failed or broken
        // stream refunds the same amount.
        const charge: CreditCharge = {
            userId: user.id,
            teamId: teamId || null,
            brandId: brandData?.id,
            action: referenceCode ? "video_refine" : "video_generate",
            amount: requiredCredits,
            metadata: { prompt, dimensions, duration: finalDuration, isRefinement: !!referenceCode },
        };

        const charged = await chargeCredits(supabase, charge);
        if (!charged.ok) {
            console.error("Credit deduction failed before video generation:", charged.reason);
            return NextResponse.json(
                charged.insufficient
                    ? { error: "Insufficient credits", details: "You do not have enough credits to generate this video." }
                    : { error: "Failed to deduct credits" },
                { status: charged.insufficient ? 402 : 500 }
            );
        }

        pendingRefund = { supabase, charge };
        // --- END CREDIT CHECK ---

        if (!process.env.GROQ_API_KEY) {
            console.error("GROQ_API_KEY is not defined");
            return NextResponse.json({ error: "Groq API key not configured" }, { status: 500 });
        }





        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

        // 1. Vision Analysis (if images are present) using Groq
        let imageDescriptions = "";
        if (selectedImages && selectedImages.length > 0) {
            try {

                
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

### TOKEN: ASSET_LOGO
- Visual Content: The official brand logo/icon provided in the brand settings.
- Usage: To show the brand logo, you MUST use <Img src="ASSET_LOGO" />. We will swap this token for the real data during render. Use this whenever the user mentions a logo or brand icon.
` : "";

    const templatesContext = VIDEO_TEMPLATES.map(t => `STYLE: ${t.name}\nDescription: ${t.description}\nPattern:\n${t.code}`).join('\n\n');

const systemPrompt = `
You are a Remotion Video Engine. Your task is to translate a structured JSON Blueprint into high-fidelity React code.

## INPUT FORMAT
You will receive a JSON Blueprint containing design decisions. Your job is to strictly follow this blueprint while generating the Remotion component.

## BRAND CONTEXT
- Title: ${brandData?.site_title || "Unknown"}
- Aesthetic: ${Array.isArray(brandData?.aesthetic) ? brandData.aesthetic.join(", ") : brandData?.aesthetic || "Modern"}
- Colors: ${brandData?.colors?.join(", ") || "Neutral"}
- Font styles: ${brandData?.fonts?.join(", ") || "Inter, sans-serif"}

## CORE RULES
1. SINGLE FILE: Return exactly one "export default function Scene()". Use <Sequence /> for multi-scene timing based on the "animations" and "duration_seconds" in the blueprint.
2. JSX: Wrap sibling elements in Fragments (<>...</>). Use <AbsoluteFill> as root.
3. ICONS: Use Lucide components directly (<Activity />).
4. ASSETS (CRITICAL!!!): Use "ASSET_LOGO" and "ASSET_IMAGE_1", etc. Use plain strings: <Img src="ASSET_LOGO" />.
5. TECHNICAL: Use hardcoded values (strings, colors) directly from the blueprint throughout the component. DO NOT use "props" or export any "schema" or "props" object.
6. COMPONENT: Only export the default "Scene" function.
7. ANIMATIONS: Implement the animations described in the blueprint using 'remotion' (spring, interpolate) or 'framer-motion'.
8. TEXT: Use standard HTML (div, h1, span, p).

## TASK
Generate the Remotion code for the blueprint provided in the user message.
`;

        try {
            const userMessage = referenceCode 
                ? `REFINEMENT REQUEST:\n1. NEW BLUEPRINT (Follow this): "${prompt}"\n2. ORIGINAL CODE TO MODIFY:\n\`\`\`tsx\n${referenceCode}\n\`\`\`` 
                : `JSON BLUEPRINT TO RENDER:\n${prompt}`;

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
                max_completion_tokens: 4000,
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

                        // Stream finished, the credits taken up front stay taken.
                        pendingRefund = null;

                        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                        controller.close();
                    } catch (streamError: any) {
                        console.error("Streaming error:", streamError);

                        if (pendingRefund) {
                            await refundCredits(
                                pendingRefund.supabase,
                                pendingRefund.charge,
                                `Video generation stream failed: ${streamError?.message || "unknown error"}`
                            );
                            pendingRefund = null;
                        }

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

            if (pendingRefund) {
                await refundCredits(
                    pendingRefund.supabase,
                    pendingRefund.charge,
                    `Video generation failed: ${groqError?.message || "unknown error"}`
                );
                pendingRefund = null;
            }

            return NextResponse.json({ 
                error: groqError.message || "Groq API error",
                details: groqError.toString()
            }, { status: 500 });
        }
    } catch (error: any) {
        console.error("Video Generation Route Error:", error);

        if (pendingRefund) {
            await refundCredits(
                pendingRefund.supabase,
                pendingRefund.charge,
                `Video generation failed: ${error?.message || "unknown error"}`
            );
            pendingRefund = null;
        }

        return NextResponse.json({ error: error.message || "Failed to generate video code" }, { status: 500 });
    }
}
