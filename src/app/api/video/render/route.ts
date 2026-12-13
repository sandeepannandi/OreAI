import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia } from "@remotion/renderer";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import path from "path";
import fs from "fs/promises";
import net from "net";
import os from "os";
import { videoRenderSchema } from "@/lib/validations";
import { handleZodError } from "@/utils/error-handler";
import { chargeCredits, getCreditBalance, refundCredits, type CreditCharge } from "@/lib/credits";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

/** Find a free TCP port so Remotion's internal server never collides with Next.js */
function getFreePort(): Promise<number> {
    return new Promise((resolve, reject) => {
        const server = net.createServer();
        server.listen(0, "127.0.0.1", () => {
            const address = server.address();
            const port = typeof address === "object" && address ? address.port : null;
            server.close(() => {
                if (port) resolve(port);
                else reject(new Error("Could not get free port"));
            });
        });
        server.on("error", reject);
    });
}

export async function POST(req: Request) {
    let srcDir = "";
    let bundleOutDir = "";
    let pendingRefund: { supabase: any; charge: CreditCharge } | null = null;

    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        // ZOD VALIDATION
        const validation = videoRenderSchema.safeParse(body);
        if (!validation.success) return handleZodError(validation.error);

        const { code, assets, duration, width, height, teamId, brandId } = validation.data;

        // --- RATE LIMITING CHECK ---
        const sixtySecondsAgo = new Date(Date.now() - 60000).toISOString();
        const { count, error: countError } = await supabase
            .from("rate_limits")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id)
            .eq("identifier", "video_render")
            .gte("created_at", sixtySecondsAgo);

        if (countError) {
            console.error("Rate limit check error:", countError);
        } else if (count !== null && count >= 5) {
            return NextResponse.json({ 
                error: "Too many requests", 
                details: "You have reached the rate limit (5/min). Please wait a minute." 
            }, { status: 429 });
        }

        // Log the current request
        await supabase.from("rate_limits").insert({
            user_id: user.id,
            identifier: "video_render"
        });

        // --- CREDIT CALCULATION & DEDUCTION ---
        // Fixed costs for video rendering (Exporting)
        // Flat 1 credit for all durations
        const requiredCredits = 1;

        // Upfront credit balance check
        const { balance: currentBalance, error: balanceError } = await getCreditBalance(supabase, user.id, teamId);

        if (balanceError || currentBalance < requiredCredits) {
            return NextResponse.json({ 
                error: "Insufficient credits", 
                details: `Rendering this video costs ${requiredCredits} credits. Your balance is ${currentBalance}.` 
            }, { status: 402 });
        }

        // Take the credits before rendering starts, so the MP4 can never be
        // handed back without being paid for. A failed render refunds it.
        const charge: CreditCharge = {
            userId: user.id,
            teamId: teamId || null,
            brandId: brandId || null,
            action: "video_render",
            amount: requiredCredits,
            metadata: { duration, width, height },
        };

        const charged = await chargeCredits(supabase, charge);
        if (!charged.ok) {
            return NextResponse.json(
                charged.insufficient
                    ? { error: "Insufficient credits", details: `Rendering this video costs ${requiredCredits} credits.` }
                    : { error: "Failed to deduct credits" },
                { status: charged.insufficient ? 402 : 500 }
            );
        }

        pendingRefund = { supabase, charge };
        // --- END CREDIT CHECK ---

        if (!code) {
            return NextResponse.json({ error: "No code provided" }, { status: 400 });
        }



        // ── 1. Clean user code ────────────────────────────────────────────────
        const match = code.match(/```(?:tsx|typescript|javascript|js)?\n([\s\S]*?)```/);
        let cleanCode = match ? match[1].trim() : code.replace(/```tsx?|```/g, "").trim();

        const importMatch = cleanCode.match(/import\s+[\{\*a-zA-Z]/);
        if (importMatch?.index !== undefined) {
            const slice = cleanCode.substring(importMatch.index);
            if (slice.includes("from") && (slice.includes('"') || slice.includes("'"))) {
                cleanCode = slice;
            }
        }

        if (assets) {
            if (assets.logoUrl) cleanCode = cleanCode.split("ASSET_LOGO").join(assets.logoUrl);
            if (assets.userImages?.length) {
                assets.userImages.forEach((img: string, i: number) => {
                    cleanCode = cleanCode.split(`ASSET_IMAGE_${i + 1}`).join(img);
                });
            }
        }

        if (!cleanCode.includes("export default") && cleanCode.includes("function")) {
            const funcMatch = cleanCode.match(/function\s+([a-zA-Z0-9_]+)/);
            if (funcMatch) cleanCode += `\nexport default ${funcMatch[1]};`;
        }

        // ── 2. Write source files outside the Next.js project tree ───────────
        const rootDir = process.cwd();
        srcDir = await fs.mkdtemp(path.join(os.tmpdir(), "remotion-src-"));
        bundleOutDir = await fs.mkdtemp(path.join(os.tmpdir(), "remotion-bundle-"));

        await fs.writeFile(path.join(srcDir, "Scene.tsx"), cleanCode);

        await fs.writeFile(
            path.join(srcDir, "Root.tsx"),
            `
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import Scene from './Scene';

const RemotionRoot: React.FC = () => (
    <Composition
        id="scene"
        component={Scene}
        durationInFrames={${duration || 300}}
        fps={30}
        width={${width || 1280}}
        height={${height || 720}}
    />
);

registerRoot(RemotionRoot);
export default RemotionRoot;
`
        );

        await fs.writeFile(
            path.join(srcDir, "tsconfig.json"),
            JSON.stringify({
                compilerOptions: {
                    jsx: "react",
                    esModuleInterop: true,
                    moduleResolution: "node",
                    allowSyntheticDefaultImports: true,
                    resolveJsonModule: true,
                },
            })
        );

        // ── 3. Bundle ─────────────────────────────────────────────────────────
        const serveUrl = await bundle({
            entryPoint: path.join(srcDir, "Root.tsx"),
            outDir: bundleOutDir,
            webpackOverride: (config) => {
                config.resolve = {
                    ...config.resolve,
                    modules: [path.join(rootDir, "node_modules"), "node_modules"],
                };
                return config;
            },
        });



        // ── 4. Reserve a free port BEFORE calling getCompositions/renderMedia ─
        //
        // Root cause of the localhost:3000 error:
        // Remotion's renderer spins up its own Express server to serve the
        // bundle to a headless browser. When no port is specified it tries 3000
        // first, which is already owned by Next.js → 404 → "not a valid Remotion
        // project". Passing an explicit free port avoids the collision entirely.
        const port = await getFreePort();


        const compositions = await getCompositions(serveUrl, { port });

        const composition = compositions.find((c) => c.id === "scene");
        if (!composition) {
            throw new Error(
                `Composition 'scene' not found. Available: ${
                    compositions.map((c) => c.id).join(", ") || "none"
                }`
            );
        }

        const outputLocation = path.join(srcDir, "out.mp4");

        await renderMedia({
            composition,
            serveUrl,
            outputLocation,
            codec: "h264",
            // Reuse the same port so only one server is started
            port,
            browserExecutable: process.env.CHROME_PATH || undefined,
        });

        // ── 5. Stream MP4 back ────────────────────────────────────────────────
        const videoBuffer = await fs.readFile(outputLocation);

        pendingRefund = null;

        return new Response(videoBuffer, {
            headers: {
                "Content-Type": "video/mp4",
                "Content-Disposition": 'attachment; filename="ore-remotion-video.mp4"',
            },
        });

    } catch (error: any) {
        console.error("Render API Error:", error);

        if (pendingRefund) {
            await refundCredits(
                pendingRefund.supabase,
                pendingRefund.charge,
                `Video render failed: ${error?.message || "unknown error"}`
            );
        }

        return NextResponse.json(
            { error: "Failed to render video", details: error.message },
            { status: 500 }
        );
    } finally {
        for (const dir of [srcDir, bundleOutDir]) {
            if (dir) {
                try { await fs.rm(dir, { recursive: true, force: true }); }
                catch (e) { console.warn("Cleanup failed for", dir, e); }
            }
        }
    }
}
