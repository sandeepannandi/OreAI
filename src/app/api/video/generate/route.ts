import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { prompt, brandData, referenceCode, referencePrompt, duration } = body;
        const finalDuration = duration || 300;

        if (!process.env.GROQ_API_KEY) {
            console.error("GROQ_API_KEY is not defined");
            return NextResponse.json({ error: "Groq API key not configured" }, { status: 500 });
        }

        console.log("Generating video with prompt:", prompt);
        if (referenceCode) console.log("Refinement mode active");
        console.log("Brand context:", brandData?.title);

        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const refinementInstruction = referenceCode ? `
## Refinement Mode
You are modifying an existing Remotion component. 
Original Prompt for the current video: "${referencePrompt}"
Original Code for the current video: 
\`\`\`tsx
${referenceCode}
\`\`\`

Instructions for Modification: "${prompt}"
Modify the code to fulfill the new instructions while maintaining the overall structure and brand alignment. Output ONLY the modified code.
` : `
## Generation Mode
The user prompt is: "${prompt}"
`;

    const systemPrompt = `
You are a "Remotion Expert" AI assistant. Your sole purpose is to generate high-quality, valid, and performant React code for Remotion videos based on user brand data and prompts.

## Core Requirements
- Output ONLY the contents of a single .tsx file.
- **CRITICAL**: Do NOT include any conversational text, introductory remarks, or explanations. The response must start immediately with an import statement.
- Do NOT include markdown code blocks (no \`\`\`tsx).
- Export a single default component.
- Use useCurrentFrame() to handle animations based on time.
- Use interpolate() from remotion for smooth transitions.
- The component must be compatible with a standard Player component.
- **Duration**: The video is currently set to ${finalDuration} frames (${finalDuration / 30} seconds at 30fps). Ensure your animations fit within this window.

## Brand Context
Name: ${brandData?.title || "Brand"}
Tagline: ${brandData?.tagline || ""}
Colors: ${brandData?.colors?.join(", ") || ""}
## Reference Structure (For Inspiration - START)
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from 'remotion';

export default function MyScene() {
    const frame = useCurrentFrame();
    const { fps, durationInFrames, width, height } = useVideoConfig();

    const opacity = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <AbsoluteFill style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' }}>
            <h1 style={{ opacity, fontSize: 80 }}>Hello World</h1>
        </AbsoluteFill>
    );
}
## Reference Structure (For Inspiration - END)

${refinementInstruction}

## Constraints
- Ensure all imports are correct and available in a standard Remotion environment.
- Use inline styles for simplicity.
- Respect the brand's colors and tone.
`;

        try {
            const userMessage = referenceCode 
                ? `REFINEMENT REQUEST: Take the provided code and modify it according to these new instructions: "${prompt}"` 
                : `Generate a new Remotion video component for: "${prompt}"`;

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
                model: "llama-3.3-70b-versatile",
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
                        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                        controller.close();
                    } catch (streamError: any) {
                        console.error("Streaming error:", streamError);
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
            return NextResponse.json({ 
                error: groqError.message || "Groq API error",
                details: groqError.toString()
            }, { status: 500 });
        }
    } catch (error: any) {
        console.error("Video Generation Route Error:", error);
        return NextResponse.json({ error: error.message || "Failed to generate video code" }, { status: 500 });
    }
}
