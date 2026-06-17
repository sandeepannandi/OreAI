import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: Request) {
    try {
        const { imageUrl, ratio } = await req.json();

        if (!imageUrl || !ratio) {
            return NextResponse.json({ error: "Missing imageUrl or ratio" }, { status: 400 });
        }

        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
        const apiKey = process.env.CLOUDINARY_API_KEY;
        const apiSecret = process.env.CLOUDINARY_API_SECRET;

        if (!cloudName || !apiKey || !apiSecret) {
            return NextResponse.json({ error: "Cloudinary configuration missing" }, { status: 500 });
        }

        // 1. Prepare upload parameters
        const timestamp = Math.round(new Date().getTime() / 1000);
        // We'll use "eager" transformations so the resized image is ready immediately
        const eager = `ar_${ratio},c_pad,b_gen_fill`;
        
        // Note: 'file' should NOT be included in the signature calculation
        const paramsToSign: any = {
            timestamp: timestamp,
            eager: eager,
        };

        // 2. Generate signature
        // Sort keys alphabetically
        const sortedKeys = Object.keys(paramsToSign).sort();
        const signatureString = sortedKeys
            .map(key => `${key}=${paramsToSign[key]}`)
            .join("&") + apiSecret;
        
        const signature = crypto
            .createHash("sha1")
            .update(signatureString)
            .digest("hex");

        // 3. Upload to Cloudinary
        const formData = new FormData();
        formData.append("file", imageUrl);
        formData.append("timestamp", timestamp.toString());
        formData.append("eager", eager);
        formData.append("api_key", apiKey);
        formData.append("signature", signature);

        const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (data.error) {
            console.error("Cloudinary Upload Error:", data.error);
            return NextResponse.json({ error: data.error.message }, { status: 500 });
        }

        // Return the eager transformation URL
        const transformedUrl = data.eager?.[0]?.secure_url || data.secure_url;

        return NextResponse.json({ url: transformedUrl });

    } catch (err: any) {
        console.error("Resize API Error:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
