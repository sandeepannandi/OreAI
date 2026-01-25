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

        const systemPrompt = `You are an expert prompt engineer. 
Generate a high-impact image prompt (MAX 20 WORDS) for the user's request.

CONTEXT:
- Brand: ${title}
- Industry: ${summary}
- Vibe: ${Array.isArray(aesthetic) ? aesthetic.join(", ") : aesthetic}

INSTRUCTIONS:
1. You are a creative director so adapt the composition to the requested media type that should convert well (e.g., Ad, Social, Editorial, Banner etc).
2. OUTPUT: A single, punchy sentence. NO QUOTES. SIMPLE LANGUAGEDON'T REPEAT THE VIBE WORDS IN THE PROMPT.
3. STRICT CONSTRAINT: Maximum 20 words.
4. SUGGEST lights based on the vibe and NEVER use neon lights.
5. NO HOLOGRAM SUGGESTIONS FOR TECH BRANDS.
6. YOU SHOULD ONLY DESCRIBE THE SUBJECT OF THE IMAGE, NOT THE BACKGROUND OR OTHERS.
7. ALWAYS START PROMPT WITH THE MEDIA TYPE THE IMAGE IS FOR`;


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
