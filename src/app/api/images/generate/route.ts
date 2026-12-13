import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { supabaseAdmin } from "@/utils/supabase/admin";
import sharp from "sharp";
import { imageGenerationSchema } from "@/lib/validations";
import { handleZodError } from "@/utils/error-handler";
import { chargeCredits, getCreditBalance, refundCredits, type CreditCharge } from "@/lib/credits";

export const dynamic = "force-dynamic";

function mapDimensionsToSize(dim: string): string {
    if (!dim) return "1024x1024";
    const lower = dim.toLowerCase();

    // Mapping based on standard keywords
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

    // If it's a pixel string (e.g. 1920x1080), ensure it's divisible by 16
    if (/^\d+x\d+$/.test(dim)) {
        const [w, h] = dim.split('x').map(Number);
        // Force divisibility by 16 for OpenAI compatibility
        const validW = Math.floor(w / 16) * 16;
        const validH = Math.floor(h / 16) * 16;
        return `${validW}x${validH}`;
    }

    return "1024x1024";
}

export async function POST(req: Request) {
    let pendingRefund: { supabase: any; charge: CreditCharge } | null = null;

    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        // ZOD VALIDATION
        const validation = imageGenerationSchema.safeParse(body);
        if (!validation.success) return handleZodError(validation.error);

        const { prompt, brandData, dimensions, resolution, assets, isRegeneration, teamId } = validation.data;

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

        const mappedSize = mapDimensionsToSize(dimensions);

        // 1. Brand Context Injection
        const brandTitle = brandData?.title || brandData?.site_title || "Modern Brand";
        const brandColors = Array.isArray(brandData?.colors) ? brandData.colors.join(", ") : brandData?.colors || "Standard";
        const brandSummary = brandData?.summary || "";
        const brandTagline = brandData?.tagline || "";
        const brandFontStyles = Array.isArray(brandData?.fonts) ? brandData.fonts.join(", ") : brandData?.fonts || "Standard";
        const brandAesthetic = Array.isArray(brandData?.aesthetic) ? brandData.aesthetic.join(", ") : brandData?.aesthetic || "";

        let brandContextString = `[Brand: ${brandTitle}. Theme Colors: ${brandColors}.`;
        if (brandSummary) brandContextString += ` Summary: ${brandSummary}.`;
        if (brandTagline) brandContextString += ` Tagline: ${brandTagline}.`;
        if (brandAesthetic) brandContextString += ` Aesthetic: ${brandAesthetic}.`;
        if (brandFontStyles) brandContextString += ` Font styles: ${brandFontStyles}.`;
        if (brandData?.logo) brandContextString += ` The brand logo is attached.`;
        brandContextString += ` Output must follow the brand aesthetic. Ensure the design is professional, perfectly balanced, and hyper-realistic. CRITICAL: Maintain a generous safe area; important subjects and elements must NOT touch the edges of the image. Use studio lighting, sharp focus, and 8k resolution for maximum quality.`;

        const brandContext = brandContextString;
        const finalPrompt = `${brandContext} ${prompt}`;

        const qualityMapping = resolution === "4K" ? "high" : "medium";
        const isEditing = (assets && assets.length > 0) || brandData?.logo;

        // --- CREDIT CALCULATION & DEDUCTION ---
        const qualityCredits = resolution === "4K" ? 2 : 1;
        
        // Match UI dimension costs
        const dim2CreditPatterns = ["4:5", "5:4", "21:9"];
        const dimensionCredits = dim2CreditPatterns.some(p => dimensions?.includes(p)) ? 2 : 1;
        let requiredCredits = Math.max(qualityCredits, dimensionCredits);
        if (isRegeneration) requiredCredits = 1;

        // Upfront credit balance check
        const { balance: currentBalance, error: balanceError } = await getCreditBalance(supabase, user.id, teamId);

        if (balanceError || currentBalance < requiredCredits) {
            console.error("Upfront credit check failed:", balanceError || `Balance ${currentBalance} is less than required ${requiredCredits}`);
            return NextResponse.json({ 
                error: "Insufficient credits", 
                details: "You do not have enough credits to generate this image." 
            }, { status: 402 });
        }

        // Take the credits before calling the image API, so an image can never
        // come back to the user without being paid for. Anything that fails
        // after this point refunds the same amount.
        const charge: CreditCharge = {
            userId: user.id,
            teamId: teamId || null,
            brandId: brandData?.id,
            action: isEditing ? "image_edit" : "image_generate",
            amount: requiredCredits,
            metadata: { prompt, dimensions, resolution, isEditing },
        };

        const charged = await chargeCredits(supabase, charge);
        if (!charged.ok) {
            console.error("Credit deduction failed before generation:", charged.reason);
            return NextResponse.json(
                charged.insufficient
                    ? { error: "Insufficient credits", details: "You do not have enough credits to generate this image." }
                    : { error: "Failed to deduct credits" },
                { status: charged.insufficient ? 402 : 500 }
            );
        }

        pendingRefund = { supabase, charge };
        // --- END CREDIT CHECK ---

        let apiUrl = "https://api.openai.com/v1/images/generations";
        let apiHeaders: Record<string, string> = {
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        };
        let apiBody: any;

        if (isEditing) {

            apiUrl = "https://api.openai.com/v1/images/edits";
            const formData = new FormData();
            formData.append("model", "gpt-image-2");
            formData.append("prompt", finalPrompt);
            formData.append("size", mappedSize);

            // Add brand logo as first reference if exists
            if (brandData?.logo) {
                try {
                    const logoRes = await fetch(brandData.logo);
                    if (logoRes.ok) {
                        const logoBuffer = await logoRes.arrayBuffer();
                        const logoBlob = new Blob([logoBuffer], { type: 'image/png' });
                        formData.append("image[]", logoBlob, "logo.png");

                    }
                } catch (e) {
                    console.error("Failed to fetch brand logo:", e);
                }
            }

            // Add user uploaded assets
            for (const item of (assets || [])) {
                let buffer: Buffer;
                if (item.startsWith('http')) {
                    const res = await fetch(item);
                    if (res.ok) {
                        buffer = Buffer.from(await res.arrayBuffer());
                    } else continue;
                } else {
                    const base64Data = item.includes(",") ? item.split(",")[1] : item;
                    buffer = Buffer.from(base64Data, 'base64');
                }
                const blob = new Blob([new Uint8Array(buffer)], { type: 'image/png' });
                formData.append("image[]", blob, "image.png");
            }
            apiBody = formData;
            // Note: Don't set Content-Type header manually for FormData, 
            // the fetch API will set it automatically with the correct boundary.
        } else {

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
        
        const { data: storageData, error: storageError } = await supabaseAdmin
            .storage
            .from("generated-images")
            .upload(fileName, optimizedBuffer, {
                contentType: 'image/webp',
                upsert: true
            });

        if (storageError) {
            throw new Error(`Storage upload failed: ${storageError.message}`);
        }

        const { data: { publicUrl } } = supabaseAdmin
            .storage
            .from("generated-images")
            .getPublicUrl(fileName);

        // 4. Save Metadata
        const { data: dbData, error: dbError } = await supabaseAdmin
            .from("brand_images")
            .insert({
                brand_id: brandData?.id,
                user_id: user.id,
                team_id: teamId || null,
                prompt: prompt,
                storage_path: fileName,
                public_url: publicUrl,
                dimensions: dimensions,
                quality: qualityMapping,
                reference_assets: assets || [],
                created_at: new Date().toISOString()
            })
            .select()
            .single();

        if (dbError) throw new Error(`Database save failed: ${dbError.message}`);

        pendingRefund = null;

        return NextResponse.json(dbData);

    } catch (error: any) {
        console.error("Image Generation Error:", error);

        if (pendingRefund) {
            await refundCredits(
                pendingRefund.supabase,
                pendingRefund.charge,
                `Image generation failed: ${error?.message || "unknown error"}`
            );
        }

        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
