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
        const { messages, brand_id, team_id } = await req.json();

        // 0. AUTH & CREDITS
        const { createClient: createServerClient } = await import("@/utils/supabase/server");
        const supabaseServer = await createServerClient();
        const { data: { user } } = await supabaseServer.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // Call the batched chat deduction RPC
        // This increments the counter and deducts 1 credit every 30 messages
        const { data: creditResult, error: creditError } = await supabaseServer.rpc('deduct_chat_credit', {
            p_user_id: user.id,
            p_team_id: team_id || null,
            p_brand_id: brand_id
        });

        if (creditError || !creditResult?.success) {
            console.error("Chat Credit Deduction failed:", creditError || creditResult?.error);
            return NextResponse.json({ 
                error: "Insufficient credits", 
                details: creditResult?.error || "Unable to verify balance" 
            }, { status: 402 });
        }
        // --- END CREDIT LOGIC ---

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
        console.log(`[Consult API] Embedding generated:`, embedding ? `${embedding.length} dimensions` : 'MISSING');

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
                match_threshold: 0.2, // Lowered for better recall
                match_count: 5,
                p_brand_id: brand_id,
            });

        if (searchError) {
            console.error("[Consult API] Supabase Search Error:", searchError);
            throw new Error("Failed to search brand memory");
        }

        console.log(`[Consult API] RAG Search Results:`, {
            count: matchedDocuments?.length || 0,
            documents: matchedDocuments?.map((d: any) => ({
                content: d.content?.substring(0, 100) + '...',
                similarity: d.similarity
            }))
        });

        // Diagnostic for 0 results
        if (!matchedDocuments || matchedDocuments.length === 0) {
            console.log(`[Consult API] RAG count 0 - performing diagnostics for brand_id: ${brand_id}`);
            const { count, error: countError } = await supabase
                .from('brand_memory')
                .select('*', { count: 'exact', head: true })
                .eq('brand_id', brand_id);

            if (countError) {
                console.error(`[Consult API] Error checking brand_memory:`, countError);
            } else {
                console.log(`[Consult API] Total records for this brand: ${count}`);
                if (count === 0) {
                    console.error(`[Consult API] NO DATA FOUND: Have you indexed this brand's assets?`);
                } else {
                    console.log(`[Consult API] Data exists but didn't match. Try lowering match_threshold.`);
                }
            }
        }

        // 4. Construct the prompt with context
        const contextText = matchedDocuments
            ?.map((doc: any) => doc.content)
            .join("\n\n");

        const systemPrompt = `You are a Brand Strategy Consultant with access to this brand's assets.

CONTEXT:
${contextText || "No brand context found."}

Answer based on the context above. Match the brand's voice. Be concise and strategic.`;

        console.log(`[Consult API] System Prompt Length:`, systemPrompt.length, 'chars');
        console.log(`[Consult API] Context provided:`, contextText ? 'YES' : 'NO');

        // 5. Save user message to chat_history
        const { error: userInsertError } = await supabase.from('chat_history').insert({
            brand_id: brand_id,
            role: 'user',
            content: lastUserMessage
        });

        if (userInsertError) {
            console.error('[Consult API] Failed to save user message:', userInsertError);
        } else {
            console.log('[Consult API] User message saved to chat_history');
        }

        // 6. Generate Response with Groq (Non-Streaming)
        const response = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                ...messages.map((m: any) => ({ role: m.role, content: m.content })),
            ],
            model: "llama-3.3-70b-versatile",
            stream: false,
            temperature: 0.6,
            max_tokens: 1024,
        });

        const assistantMessage = (response.choices[0]?.message?.content || "").trim();

        // 8. Save assistant response to chat_history
        if (assistantMessage) {
            const { error: assistantInsertError } = await supabase.from('chat_history').insert({
                brand_id: brand_id,
                role: 'assistant',
                content: assistantMessage
            });

            if (assistantInsertError) {
                console.error('[Consult API] Failed to save assistant message:', assistantInsertError);
            }
        }

        return NextResponse.json({
            content: assistantMessage
        });

    } catch (error: any) {
        console.error("Consult API Error:", error);
        return NextResponse.json({ error: "Consultation failed", details: error.message }, { status: 500 });
    }
}
