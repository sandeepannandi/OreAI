import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase Client (Preferably use Service Role Key for admin tasks, 
// but for this user-centric app, provided anon key + RLS works if header is passed)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(req: NextRequest) {
    try {
        const { brand_id, content } = await req.json();
        const hfKey = process.env.HF_API_KEY;

        if (!brand_id || !content) {
            return NextResponse.json({ error: "Missing brand_id or content" }, { status: 400 });
        }

        if (!hfKey) {
            return NextResponse.json({ error: "Missing Hugging Face API Key" }, { status: 500 });
        }

        // 1. Chunk the content (Basic chunking by Sections for now)
        // We assume 'content' comes in as a structured object or we construct it.
        // For simplicity, let's assume we receive an object of { section: text } and we array-ify it.
        // Or if it's a big string, we split it. 
        // Let's expect 'content' to be an array of objects: { text: "...", metadata: {...} }

        let chunks: { text: string; metadata: any }[] = [];

        if (Array.isArray(content)) {
            chunks = content;
        } else {
            return NextResponse.json({ error: "Content must be an array of chunks" }, { status: 400 });
        }

        const supabase = createClient(supabaseUrl, supabaseAnonKey, {
            global: {
                headers: {
                    Authorization: req.headers.get('Authorization') || '',
                },
            },
        });

        // 2. Generate Embeddings using Nomic-Embed-Text via Hugging Face
        // Nomic supports "search_document" prefix for indexing
        const textsToEmbed = chunks.map(c => `search_document: ${c.text}`);

        const embeddingResponse = await fetch(
            "https://api-inference.huggingface.co/models/nomic-ai/nomic-embed-text-v1.5",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${hfKey}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ inputs: textsToEmbed }),
            }
        );

        if (!embeddingResponse.ok) {
            const err = await embeddingResponse.text();
            console.error("HF Error:", err);
            return NextResponse.json({ error: "Failed to generate embeddings", details: err }, { status: 500 });
        }

        const embeddings = await embeddingResponse.json();

        // 3. Prepare rows for insertion
        // embeddings is typically an array of arrays (vectors)
        // Ensure dimensionality is 768

        const rowsToInsert = chunks.map((chunk, idx) => ({
            brand_id: brand_id,
            content: chunk.text,
            metadata: chunk.metadata || {},
            embedding: embeddings[idx] // The vector
        }));

        // 4. Insert into Supabase
        const { error } = await supabase
            .from("brand_memory")
            .insert(rowsToInsert);

        if (error) {
            console.error("Supabase Insert Error:", error);
            return NextResponse.json({ error: "Failed to save memory", details: error }, { status: 500 });
        }

        return NextResponse.json({ success: true, count: rowsToInsert.length });

    } catch (error: any) {
        console.error("Index API Error:", error);
        return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
    }
}
