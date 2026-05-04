import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function POST(req: Request) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { site_url, colors, fonts, description } = body;
        console.log("Analyzing brand with Groq for URL:", site_url);

        if (!process.env.GROQ_API_KEY) {
            console.error("GROQ_API_KEY is not defined in environment variables");
            return NextResponse.json({ error: "Groq API key not configured" }, { status: 500 });
        }

        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

        if (!site_url) {
            return NextResponse.json({ error: "Site URL is required" }, { status: 400 });
        }

        const prompt = `
      You are a brand analysis expert. Analyze the following brand details and provide a list of exactly 3 tags for its "Tone" and exactly 3 tags for its "Aesthetic".
      
      Site URL: ${site_url}
      Colors: ${colors?.join(", ") || "Not provided"}
      Fonts: ${fonts?.join(", ") || "Not provided"}
      Description: ${description || "Not provided"}
      
      Return the result ONLY as a VALID JSON object with the following structure:
      {
        "tone": ["Tag1", "Tag2", "Tag3"],
        "aesthetic": ["Tag1", "Tag2", "Tag3"]
      }
      
      The tags should be professional, evocative, and specific to the brand's identity based on the provided information. Use lowercase for tags unless they are proper nouns.
    `;

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            model: "qwen/qwen3-32b",
            response_format: { type: "json_object" },
        });

        const text = chatCompletion.choices[0]?.message?.content || "{}";
        const analysis = JSON.parse(text);

        return NextResponse.json({ success: true, data: analysis });
    } catch (error: any) {
        console.error("Groq Analysis Error:", error);

        // Handle specific rate limit error
        if (error.status === 429) {
            return NextResponse.json({
                error: "Too Many Requests. Groq is hitting rate limits. Please wait a minute and try again."
            }, { status: 429 });
        }

        return NextResponse.json({ error: "Failed to analyze brand: " + (error.message || "Unknown error") }, { status: 500 });
    }
}
