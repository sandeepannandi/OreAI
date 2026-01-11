import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Groq from "groq-sdk";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const groqApiKey = process.env.GROQ_API_KEY;

// Initialize Groq Client
const groq = new Groq({
    apiKey: groqApiKey,
});

export async function POST(req: NextRequest) {
    try {
        const { messages, brand_id } = await req.json();

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
        }

        if (!brand_id) {
            return NextResponse.json({ error: "Missing brand_id" }, { status: 400 });
        }

        if (!groqApiKey) {
            return NextResponse.json({ error: "Server misconfiguration: Missing Groq API key" }, { status: 500 });
        }

        // 1. Get the latest user query
        const lastUserMessage = messages.filter(m => m.role === 'user').pop()?.content;

        if (!lastUserMessage) {
            return NextResponse.json({ error: "No user message found" }, { status: 400 });
        }

        // 2. Generate query embedding via Edge Function
        console.log(`[Consult API] Generating embedding for query...`);

        const embeddingResponse = await fetch("https://eaiygehqstaiuhkixyvk.supabase.co/functions/v1/process-brand-data", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${supabaseAnonKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                mode: "query",
                query: lastUserMessage
            }),
        });

        if (!embeddingResponse.ok) {
            const errorText = await embeddingResponse.text();
            console.error(`[Consult API] Edge Function failed: ${errorText}`);
            throw new Error(`Embedding failed: ${errorText}`);
        }

        const { embedding } = await embeddingResponse.json();

        // 3. Search for relevant brand memory (RAG)
        const supabase = createClient(supabaseUrl, supabaseAnonKey, {
            global: {
                headers: {
                    Authorization: req.headers.get('Authorization') || '',
                },
            },
        });

        // Call the RPC function we created earlier
        const { data: matchedDocuments, error: searchError } = await supabase
            .rpc("match_brand_memory", {
                query_embedding: embedding,
                match_threshold: 0.3, // Adjust based on testing
                match_count: 5,
                p_brand_id: brand_id,
            });

        if (searchError) {
            console.error("Supabase Search Error:", searchError);
            throw new Error("Failed to search brand memory");
        }

        // 4. Construct the prompt with context
        const contextText = matchedDocuments
            ?.map((doc: any) => `---\n${doc.content}\n---`)
            .join("\n");

        const systemPrompt = `You are an expert Brand Strategy Consultant.
You have access to a specific brand's identity, assets, and strategy stored in your memory.
        
CONTEXT FROM BRAND MEMORY:
${contextText || "No specific brand memory found for this query."}

INSTRUCTIONS:
- Answer the user's question based PRIMARILY on the provided context.
- Maintain the brand's tone and voice if described in the context.
- Be helpful, strategic, and concise.
- If the answer isn't in the context, use your general marketing knowledge but mention that it's a general recommendation.`;

        // 5. Generate Response with Groq (Streaming)
        // Using "qwen-3-32b" as requested (or falling back to a known stable ID if needed)
        const completion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                ...messages.map((m: any) => ({ role: m.role, content: m.content })),
            ],
            // Using the confirmed ID for Qwen 3 32B on Groq
            model: "qwen/qwen-3-32b",
            stream: true,
            temperature: 0.6,
            max_tokens: 1024,
        });

        // 6. Return Streaming Response
        const stream = new ReadableStream({
            async start(controller) {
                const encoder = new TextEncoder();
                for await (const chunk of completion) {
                    const content = chunk.choices[0]?.delta?.content || "";
                    if (content) {
                        controller.enqueue(encoder.encode(content));
                    }
                }
                controller.close();
            },
        });

        return new NextResponse(stream, {
            headers: {
                "Content-Type": "text/event-stream",
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
            },
        });

    } catch (error: any) {
        console.error("Consult API Error:", error);
        return NextResponse.json({ error: "Consultation failed", details: error.message }, { status: 500 });
    }
}
