import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groqApiKey = process.env.GROQ_API_KEY;

const groq = new Groq({
    apiKey: groqApiKey,
});

export async function POST(req: NextRequest) {
    try {
        const { brandData, type, topic } = await req.json();

        if (!brandData) {
            return NextResponse.json({ error: "Missing brand data" }, { status: 400 });
        }

        if (!groqApiKey) {
            return NextResponse.json({ error: "Server misconfiguration: Missing Groq API key" }, { status: 500 });
        }

        const { summary, title, aesthetic, tagline } = brandData;
        const taglinePart = tagline ? ` | Tagline: ${tagline}` : "";

        const systemPrompt = `Expert image-prompt engineer. Write a fully detailed image generation prompt (100 WORDS MAX).

BRAND: ${title} | ${summary} | Tagline: ${taglinePart} | Vibe: ${Array.isArray(aesthetic) ? aesthetic.join(", ") : aesthetic}

RULES:
1. Start with the media type (eg- Generate a/an and followed by the topic user asks for).
2. Describe a HIGH-FIDELITY, complete scene which is very detailed: subject details, arrangement/composition, specific lighting setup (e.g., volumetric lighting, high-contrast chiaroscuro, soft studio glow, etc what is best for the given topic and brand), camera optics (e.g., 35mm wide angle, macro lens, 85mm portrait blur, etc), and materials/textures.
3. TYPOGRAPHY: If the concept requires text, specify the exact text in "quotes", the font style (bold sans-serif, elegant script, retro serif, etc what is best for the given topic and brand), its precise position (centered, upper third, overlayed on object, etc), and color.
4. ABSOLUTES: NO quotes (except for image text), NO neon lights, NO holograms unless requested. Output one vivid, professional paragraph of maximum 100 words.`;

        const response = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: `Generate a detailed prompt for: ${topic}` },
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.7,
            max_tokens: 1024,
        });

        const assistantMessage = (response.choices[0]?.message?.content || "").trim();

        return NextResponse.json({
            prompt: assistantMessage
        });

    } catch (error: any) {
        console.error("Generate Prompt API Error:", error);
        return NextResponse.json({ error: "Failed to generate prompt", details: error.message }, { status: 500 });
    }
}
