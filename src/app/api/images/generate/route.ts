import { NextResponse } from "next/server";
import { supabaseClient } from "@/lib/supabaseClient";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { prompt, brandData, dimensions, resolution, assets } = body;

        // 1. Parameter Mapping
        const qualityMapping = resolution === "4K" ? "high" : "medium";

        // 2. Prepare Multi-Modal Payload for Responses API
        // Correct syntax: "input_text" and "input_image"
        const content = [
            { type: "input_text", text: prompt },
            ...(assets || []).map((b64: string) => ({
                type: "input_image",
                image_url: { url: b64.startsWith('data:') ? b64 : `data:image/png;base64,${b64}` }
            }))
        ];

        const apiPayload = {
            model: "gpt-4o", // The orchestrator model
            input: [
                {
                    role: "user",
                    content: content
                }
            ],
            tools: [
                {
                    type: "image_generation",
                    image_generation: {
                        model: "gpt-image-2",
                        size: dimensions,
                        quality: qualityMapping
                    }
                }
            ],
            tool_choice: { type: "tool", name: "image_generation" }
        };

        console.log(`Calling Responses API with ${assets?.length || 0} reference images...`);

        const response = await fetch("https://api.openai.com/v1/responses", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(apiPayload)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Responses API failed: ${errorText}`);
        }

        const result = await response.json();
        
        // Correct parsing for Responses API:
        // Filter output for type "image_generation_call" and extract the result
        // The result is usually either a URL or a base64 string.
        const imageData = result.output
            ?.filter((out: any) => out.type === "image_generation_call")
            ?.map((out: any) => out.result);

        const imageIdentifier = imageData?.[0]; // This can be a URL or base64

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
        const fileName = `images/${brandData?.id || 'default'}/${timestamp}.png`;
        
        const { data: storageData, error: storageError } = await supabaseClient
            .storage
            .from("generated-images")
            .upload(fileName, buffer, {
                contentType: 'image/png',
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
                prompt: prompt,
                storage_path: fileName,
                public_url: publicUrl,
                dimensions: dimensions,
                quality: qualityMapping,
                created_at: new Date().toISOString()
            })
            .select()
            .single();

        if (dbError) throw new Error(`Database save failed: ${dbError.message}`);

        return NextResponse.json(dbData);

    } catch (error: any) {
        console.error("Image Generation Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
