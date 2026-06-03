import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { amount, teamId, brandId, reason } = await req.json();

        if (!amount || amount <= 0) {
            return NextResponse.json({ error: "Invalid refund amount" }, { status: 400 });
        }

        console.log(`Processing atomic refund for user ${user.id}: ${amount} credits. Reason: ${reason}`);
        
        // Use the new atomic RPC to update balance AND transaction log in one step
        const { data: refundResult, error: refundError } = await supabase.rpc('refund_credits', {
            p_user_id: user.id,
            p_team_id: teamId || null,
            p_amount: amount,
            p_description: reason || 'Video rendering failure refund',
            p_reference_type: 'video_generation',
            p_reference_id: brandId // mapping brandId to reference_id for tracking
        });

        if (refundError || !refundResult?.success) {
            console.error("RPC Refund Error:", refundError || refundResult?.error);
            return NextResponse.json({ error: "Failed to process database refund" }, { status: 500 });
        }

        return NextResponse.json({ success: true, newBalance: refundResult.newBalance });
    } catch (error: any) {
        console.error("Refund API Error:", error);
        return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
    }
}
