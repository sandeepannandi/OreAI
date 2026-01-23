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

        const { site_title, summary, colors, fonts, tone, aesthetic } = brandData;

        const systemPrompt = `You are a Visual Art Director. Your goal is to translate a brand's identity into a short, high-impact prompt for image generation.

BRAND DNA:
- Brand Name: ${site_title}
- Description: ${summary}
- Colors: ${Array.isArray(colors) ? colors.join(", ") : colors} (Use as lighting/accents)
- Aesthetic: ${Array.isArray(aesthetic) ? aesthetic.join(", ") : aesthetic}

TASK:
Generate a concise art direction brief (max 50 words) for: ${topic}.

RULES:
- Focus ONLY on: Subject, Lighting, Composition, and Atmosphere.
- Brand colors should be used for rim lighting, ambient glow, or subtle highlights.
- No slogans, no logos, no UI elements.
- Style: Premium, lifestyle photography, or minimal 3D render.
- Output ONLY the brief. No commentary.`;

        const response = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: `Generate a detailed prompt for: ${topic}` },
            ],
            model: "qwen/qwen3-32b",
            temperature: 0.7,
            max_tokens: 1024,
        });

        let assistantMessage = response.choices[0]?.message?.content || "";

        // Clean up <think> tags if they appear
        assistantMessage = assistantMessage.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

        return NextResponse.json({
            prompt: assistantMessage
        });

    } catch (error: any) {
        console.error("Generate Prompt API Error:", error);
        return NextResponse.json({ error: "Failed to generate prompt", details: error.message }, { status: 500 });
    }
}
