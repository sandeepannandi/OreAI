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
        const { amount, action, teamId, brandId, metadata } = body;

        if (!amount || !action) {
            return NextResponse.json({ error: "Amount and action are required" }, { status: 400 });
        }

        // 1. Check current balance
        let balanceQuery = supabase.from("credit_balances").select("balance");
        if (teamId) {
            balanceQuery = balanceQuery.eq("team_id", teamId);
        } else {
            balanceQuery = balanceQuery.eq("user_id", user.id).is("team_id", null);
        }

        const { data: balanceData, error: balanceError } = await balanceQuery.single();
        const currentBalance = balanceData?.balance ?? 0;

        if (balanceError || currentBalance < amount) {
            return NextResponse.json({ 
                error: "Insufficient credits", 
                details: `Action costs ${amount} credits. Your balance is ${currentBalance}.` 
            }, { status: 402 });
        }

        // 2. Perform Atomic Deduction
        const { data: result, error: creditError } = await supabase.rpc('deduct_credits_v2', {
            p_user_id: user.id,
            p_team_id: teamId || null,
            p_brand_id: brandId || null,
            p_action: action,
            p_quality_credits: amount,
            p_dimension_credits: 0,
            p_request_meta: metadata || {}
        });

        if (creditError || !result?.success) {
            console.error("Credit deduction failed:", creditError || result?.error);
            return NextResponse.json({ error: "Failed to deduct credits" }, { status: 500 });
        }

        return NextResponse.json({ success: true, newBalance: result.new_balance });

    } catch (error: any) {
        console.error("Credit API Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
