import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@/utils/supabase/server";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: NextRequest) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { prompt, brandData, selectedImages, duration, dimensions } = await req.json();

        const systemPrompt = `You are a professional Video Design Architect. Your task is to convert a user's creative request into a highly precise, structured JSON "blueprint" for a programmatic video engine.

## BRAND CONTEXT
- Title: ${brandData?.site_title || "Unknown"}
- Aesthetic: ${Array.isArray(brandData?.aesthetic) ? brandData.aesthetic.join(", ") : brandData?.aesthetic || "Modern"}
- Colors: ${brandData?.colors?.join(", ") || "Neutral"}
- Font styles: ${brandData?.fonts?.join(", ") || "Inter, Roboto, sans-serif"}

## OUTPUT FORMAT (STRICT JSON)
You MUST output ONLY valid JSON. No prose. No extra texts. No markdown blocks. 

### SCHEMA INSTRUCTIONS:
Be as detailed as possible. The schema below is a MINIMUM requirement. You are encouraged to expand on the objects to describe a truly cinematic experience as the user wants. Use precise hex codes, specific Google Font weights (e.g., 'Inter 800'), and detailed motion paths.

### MINIMUM SCHEMA:
{
  "duration_seconds": number,
  "dimensions": "string",
  "theme": {
    "background_color": "string",
    "primary_font": "string",
    "accent_color": "string",
    "secondary_color": "string (optional)",
    "visual_vibe": "string (Detailed description of the mood)"
  },
  "assets": {
    "title_text": "string",
    "subtitle_text": "string",
    "cta_text": "string",
    "audio_mood": "string",
    "additional_elements": "array of strings (descibing overlays, particles, etc)"
  },
  "animations": [
    { 
      "target": "string", 
      "type": "string", 
      "delay_ms": number,
      "duration_ms": number,
      "easing": "string",
      "properties": "object (e.g. { startX: 0, endX: 100, blur: 10 })"
    }
  ]
}

## RULES:
1. UNLIMITED DETAIL: Do not hold back on complexity. Describe multiple layered animations and subtle micro-motions.
2. DESIGN SENSE: Select colors from the brand palette that contrast well.
3. TIMING: Sequence animations logically.
4. ASSETS: Refer to images as "ASSET_IMAGE_1", "ASSET_IMAGE_2", etc.
5. TECHNICAL: Ensure the final output is a single, perfectly parsable JSON object.
`;

        const response = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: `Generate a video blueprint for: "${prompt}". 
                Requested Duration: ${duration || "auto"}. 
                Dimensions: ${dimensions || "Widescreen (16:9)"}.
                Available Images count: ${selectedImages?.length || 0}.` },
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.2, // Low temperature for high structure
            response_format: { type: "json_object" },
        });

        const blueprint = response.choices[0]?.message?.content;

        return NextResponse.json({
            blueprint: JSON.parse(blueprint || "{}")
        });

    } catch (error: any) {
        console.error("Generate Blueprint API Error:", error);
        return NextResponse.json({ error: "Failed to generate blueprint", details: error.message }, { status: 500 });
    }
}
