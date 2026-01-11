import { NextRequest, NextResponse } from "next/server";

const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(req: NextRequest) {
    try {
        const { brand_id, content } = await req.json();

        if (!brand_id || !content) {
            return NextResponse.json({ error: "Missing brand_id or content" }, { status: 400 });
        }

        if (!Array.isArray(content)) {
            return NextResponse.json({ error: "Content must be an array of chunks" }, { status: 400 });
        }

        console.log(`[Brand Index] Indexing ${content.length} chunks for brand ${brand_id}`);

        // Call Edge Function for embedding generation and database insertion
        const response = await fetch("https://eaiygehqstaiuhkixyvk.supabase.co/functions/v1/process-brand-data", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${supabaseAnonKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                mode: "ingest",
                brand_id: brand_id,
                content: content
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`[Brand Index] Edge Function failed: ${response.status} - ${errorText}`);
            return NextResponse.json({ error: "Indexing failed", details: errorText }, { status: response.status });
        }

        const result = await response.json();
        console.log(`[Brand Index] Success: Indexed ${result.count} chunks`);

        return NextResponse.json({ success: true, count: result.count });

    } catch (error: any) {
        console.error("Index API Error:", error);
        return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
    }
}
