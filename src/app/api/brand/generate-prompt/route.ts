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

        const { summary, title, aesthetic } = brandData;

        const systemPrompt = `Expert image-prompt engineer. Write a fully detailed image generation prompt (50-80 WORDS).

BRAND: ${title} | ${summary} | Vibe: ${Array.isArray(aesthetic) ? aesthetic.join(", ") : aesthetic}

RULES:
1. Start with the media type (eg- Generate a/an and then whatever the topic user asks for). Adapt composition to that format.
2. Describe the COMPLETE image: subject, pose/arrangement, lighting setup, camera angle, textures/materials, color palette, and mood. Be specific — name the light type (softbox, golden hour, rim light etc.), the lens feel (macro, wide, cinematic), and surface qualities.
3. NO quotes, NO neon lights, NO holograms. Don't echo the vibe words. Output one vivid paragraph.`;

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
