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

        const { tone, aesthetic, summary } = brandData;

        const systemPrompt = `You are a concise Prompt Engineer. 
Produce a 1-2 sentence image prompt that is plain, literal, and direct.

BRAND CONTEXT (Use for inspiration/vibe ONLY. Do NOT leak brand terms):
- Industry & Subject: ${summary}
- Tone: ${Array.isArray(tone) ? tone.join(", ") : tone}
- Aesthetic: ${Array.isArray(aesthetic) ? aesthetic.join(", ") : aesthetic}

VARIETY & SCENARIO RULES:
1. Don't repeat the same subject. If the industry is tech, vary between showing:
   - HUMANS: Focused, working, collaborating (Lifestyle).
   - OBJECTS: Macro shots of hardware, clean terminal screens, diagrams (Detail).
   - SPACES: Minimal workspaces, dramatic architecture, night-time studio glow (Environment).
2. Avoid using the literal words "Industry" or "Subject" in the prompt.

EXAMPLES OF SUCCESS:
- "A social post showing a person's hands typing on a sleek mechanical keyboard with a subtle code-covered screen in the background."
- "An advertisement showing a developer gesturing at a chalkboard next to a high-fidelity terminal interface."
- "An editorial image showing a macro shot of a server rack with soft atmospheric lighting."

RULES:
1. Pattern: [Format] showing [Subject] [Action].
2. Nouns and verbs only. No wordy "yapping" or design theory.
3. Return ONLY the final prompt.`;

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
