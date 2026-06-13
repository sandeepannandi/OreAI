import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { image, name } = body;

        if (!image) {
            return NextResponse.json({ error: "No image provided" }, { status: 400 });
        }

        // --- RATE LIMITING CHECK ---
        const sixtySecondsAgo = new Date(Date.now() - 60000).toISOString();
        const { count, error: countError } = await supabase
            .from("rate_limits")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id)
            .eq("identifier", "image_upload")
            .gte("created_at", sixtySecondsAgo);

        if (countError) {
            console.error("Rate limit check error:", countError);
        } else if (count !== null && count >= 10) {
            return NextResponse.json({ 
                error: "Too many requests", 
                details: "You have reached the rate limit (10/min). Please wait a minute." 
            }, { status: 429 });
        }

        // Log the current request
        await supabase.from("rate_limits").insert({
            user_id: user.id,
            identifier: "image_upload"
        });

        // 5MB Limit Check (base64 length approximation)
        // base64 is ~4/3 of actual size. 5MB * 4/3 = 6.67MB characters
        const MAX_B64_LENGTH = 5 * 1024 * 1024 * (4/3);
        if (image.length > MAX_B64_LENGTH) {
            return NextResponse.json({ error: "Image too large", details: "Max file size is 5MB" }, { status: 413 });
        }

        const IMGBB_API_KEY = process.env.IMGBB_API_KEY;
        if (!IMGBB_API_KEY) {
            return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
        }

        // Prepare FormData for ImgBB
        // ImgBB accepts 'image' as base64 string (without data:image/xxx;base64, prefix)
        const base64Data = image.includes(",") ? image.split(",")[1] : image;
        
        const formData = new FormData();
        formData.append("image", base64Data);
        if (name) formData.append("name", name);

        const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("ImgBB API failed:", errorText);
            return NextResponse.json({ error: "Failed to upload image to host" }, { status: 502 });
        }

        const result = await response.json();
        
        if (!result.success) {
            return NextResponse.json({ error: "Image hosting service error" }, { status: 502 });
        }

        return NextResponse.json({ 
            url: result.data.url,
            thumb: result.data.thumb?.url,
            delete_url: result.data.delete_url
        });

    } catch (error: any) {
        console.error("Upload API Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
