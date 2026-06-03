import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { supabaseClient } from "@/lib/supabaseClient";
import sharp from "sharp";

export const dynamic = "force-dynamic";

function mapDimensionsToSize(dim: string): string {
    if (!dim) return "auto";
    if (/^\d+x\d+$/.test(dim)) return dim;

    const lower = dim.toLowerCase();
    if (lower.includes("auto")) return "auto";
    if (lower.includes("1:1") || lower.includes("square")) return "1024x1024";
    if (lower.includes("9:16") || lower.includes("mobile")) return "1024x1792";
    if (lower.includes("16:9") || lower.includes("widescreen")) return "1792x1024";
    if (lower.includes("2:3")) return "1024x1536";
    if (lower.includes("3:4")) return "768x1024";
    if (lower.includes("4:5") || lower.includes("social")) return "1024x1280";
    if (lower.includes("3:2")) return "1536x1024";
    if (lower.includes("4:3")) return "1024x768";
    if (lower.includes("5:4") || lower.includes("classic")) return "1280x1024";
    if (lower.includes("21:9") || lower.includes("cinematic")) return "1792x1024";

    return "1024x1024";
}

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
            .eq("identifier", "image_gen")
            .gte("created_at", sixtySecondsAgo);

        if (countError) {
            console.error("Rate limit check error:", countError);
        } else if (count !== null && count >= 10) {
            return NextResponse.json({ 
                error: "Too many requests", 
                details: "You have reached the rate limit (10/min). Please wait a minute." 
            }, { status: 429 });
        }

        // Log the current request
        await supabase.from("rate_limits").insert({
            user_id: user.id,
            identifier: "image_gen"
        });

        const body = await req.json();
        const { prompt, brandData, dimensions, resolution, assets, isRegeneration, teamId, skill } = body;
        const mappedSize = mapDimensionsToSize(dimensions);

        // --- SKILL INSTRUCTIONS MAPPING ---
        const imageSkillInstructionsMap: Record<string, string> = {
            liquid_chrome: "Surround the subject with highly reflective, fluid-like chrome textures. Use high-contrast studio lighting to create sharp specular highlights and deep, warped reflections. The aesthetic should feel futuristic and premium.",
            infrared_dreams: "Apply a false-color infrared look. Natural foliage should become vibrant magenta or pink, while water and skies become deep teals or electric blues. High contrast and ethereal atmospheric glow.",
            risograph_indie: "Simulate risograph printing with distinct grain textures, organic ink-bleed at edges, and slight color misregistration. Use a limited, vibrant color palette typical of indie print culture.",
            vaporwave_glow: "Incorporate 80s synthwave elements: neon wireframe grids, low-poly geometry, and hazy sunset gradients of pink, cyan, and purple. The overall mood should be nostalgic and digital.",
            double_exposure: "Create a double exposure effect where a primary silhouette acts as a window into a secondary environment or texture. Use soft transparencies and high-contrast edges to separate the subjects artistically.",
            ukiyo_pop: "Use the flat perspective and bold linework of traditional Japanese Ukiyo-e prints. Mix this with hyper-vibrant pop-art colors and modern subjects for a unique cultural fusion.",
            macro_abstract: "Simulate a macro lens with extremely shallow depth of field. Focus on the raw texture of materials like woven fabric, liquid droplets, or brushed metal, turning them into organic abstract compositions.",
            claymation_3d: "Model everything with a tactile, hand-molded clay texture. Include subtle fingerprints, uneven surfaces, and soft rounded shapes to simulate traditional stop-motion claymation."
        };

        let activeSkillInstruction = "";
        if (skill) {
            if (skill.id === "custom") {
                activeSkillInstruction = skill.customInstructions || "";
            } else {
                activeSkillInstruction = imageSkillInstructionsMap[skill.id] || "";
            }
        }

        // 1. Brand Context Injection
        const brandTitle = brandData?.title || brandData?.site_title || "Modern Brand";
        const brandColors = Array.isArray(brandData?.colors) ? brandData.colors.join(", ") : brandData?.colors || "Standard";
        
        let contextParts = [`[Brand: ${brandTitle}. Theme Colors: ${brandColors}. Output MUST follow this brand's aesthetic.]`];
        if (activeSkillInstruction) {
            contextParts.push(`[Skill Instruction: ${activeSkillInstruction}]`);
        }
        
        const brandContext = contextParts.join(" ");
        const finalPrompt = isRegeneration ? prompt : `${brandContext} ${prompt}`;

        const qualityMapping = resolution === "4K" ? "high" : "medium";
        const isEditing = (assets && assets.length > 0) || (brandData?.logo && !isRegeneration);

        // --- CREDIT CALCULATION & DEDUCTION ---
        const qualityCredits = resolution === "4K" ? 2 : 1;
        
        // Match UI dimension costs
        const dim2CreditPatterns = ["4:5", "5:4", "21:9"];
        const dimensionCredits = dim2CreditPatterns.some(p => dimensions?.includes(p)) ? 2 : 1;
        const requiredCredits = Math.max(qualityCredits, dimensionCredits);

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
                details: "You do not have enough credits to generate this image." 
            }, { status: 402 });
        }
        // --- END CREDIT CHECK ---

        let apiUrl = "https://api.openai.com/v1/images/generations";
        let apiHeaders: Record<string, string> = {
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        };
        let apiBody: any;

        if (isEditing) {
            console.log("Preparing Edits API with brand identity...");
            apiUrl = "https://api.openai.com/v1/images/edits";
            const formData = new FormData();
            formData.append("model", "gpt-image-2");
            formData.append("prompt", finalPrompt);
            formData.append("size", mappedSize);

            // Add brand logo as first reference if exists
            if (brandData?.logo && !isRegeneration) {
                try {
                    const logoRes = await fetch(brandData.logo);
                    if (logoRes.ok) {
                        const logoBuffer = await logoRes.arrayBuffer();
                        const logoBlob = new Blob([logoBuffer], { type: 'image/png' });
                        formData.append("image[]", logoBlob, "logo.png");
                        console.log("Brand logo injected as reference.");
                    }
                } catch (e) {
                    console.error("Failed to fetch brand logo:", e);
                }
            }

            // Add user uploaded assets
            for (const b64 of (assets || [])) {
                const base64Data = b64.includes(",") ? b64.split(",")[1] : b64;
                const buffer = Buffer.from(base64Data, 'base64');
                const blob = new Blob([buffer], { type: 'image/png' });
                formData.append("image[]", blob, "image.png");
            }
            apiBody = formData;
            // Note: Don't set Content-Type header manually for FormData, 
            // the fetch API will set it automatically with the correct boundary.
        } else {
            console.log("Calling Generations API with brand context...");
            apiHeaders["Content-Type"] = "application/json";
            apiBody = JSON.stringify({
                model: "gpt-image-2",
                prompt: finalPrompt,
                size: mappedSize,
                quality: qualityMapping,
                n: 1,
            });
        }

        const response = await fetch(apiUrl, {
            method: "POST",
            headers: apiHeaders,
            body: apiBody
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`OpenAI API failed (${response.status}): ${errorText}`);
        }

        const result = await response.json();
        
        // Standard parsing for Generations/Edits API:
        const imageIdentifier = result.data?.[0]?.b64_json || result.data?.[0]?.url;

        if (!imageIdentifier) {
            console.error("No image data in API response:", JSON.stringify(result));
            throw new Error("Failed to extract image data from API response");
        }

        // 3. Persist to Supabase Storage
        let buffer: Buffer;
        if (imageIdentifier.startsWith('http')) {
            const imageRes = await fetch(imageIdentifier);
            if (!imageRes.ok) throw new Error("Failed to download generated image");
            const arrayBuffer = await imageRes.arrayBuffer();
            buffer = Buffer.from(arrayBuffer);
        } else {
            // Assume base64
            buffer = Buffer.from(imageIdentifier, 'base64');
        }
        
        const timestamp = Date.now();
        const fileName = `images/${brandData?.id || 'default'}/${timestamp}.webp`;

        // Convert to WebP for storage optimization
        const optimizedBuffer = await sharp(buffer)
            .webp({ quality: 100 })
            .toBuffer();
        
        const { data: storageData, error: storageError } = await supabaseClient
            .storage
            .from("generated-images")
            .upload(fileName, optimizedBuffer, {
                contentType: 'image/webp',
                upsert: true
            });

        if (storageError) {
            throw new Error(`Storage upload failed: ${storageError.message}`);
        }

        const { data: { publicUrl } } = supabaseClient
            .storage
            .from("generated-images")
            .getPublicUrl(fileName);

        // 4. Save Metadata
        const { data: dbData, error: dbError } = await supabaseClient
            .from("brand_images")
            .insert({
                brand_id: brandData?.id,
                team_id: teamId || null,
                prompt: prompt,
                storage_path: fileName,
                public_url: publicUrl,
                dimensions: dimensions,
                quality: qualityMapping,
                reference_assets: assets,
                created_at: new Date().toISOString()
            })
            .select()
            .single();

        if (dbError) throw new Error(`Database save failed: ${dbError.message}`);

        // --- PERFORM DEFERRED CREDIT DEDUCTION ---
        const { data: creditResult, error: creditError } = await supabase.rpc('deduct_credits_v2', {
            p_user_id: user.id,
            p_team_id: teamId || null,
            p_brand_id: brandData?.id,
            p_action: isEditing ? 'image_edit' : 'image_generate',
            p_quality_credits: qualityCredits,
            p_dimension_credits: dimensionCredits,
            p_request_meta: { prompt, dimensions, resolution, isEditing }
        });

        if (creditError || !creditResult?.success) {
            console.error("Deferred Credit Deduction failed:", creditError || creditResult?.error);
        }
        // --- END DEFERRED CREDIT DEDUCTION ---

        return NextResponse.json(dbData);

    } catch (error: any) {
        console.error("Image Generation Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
