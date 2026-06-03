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

        console.log(`Processing refund for user ${user.id}: ${amount} credits. Reason: ${reason}`);

        // Call the same RPC or a simplified version to increment credits
        // We leverage a direct update here for speed, but ideally use an RPC for atomic safety
        let query = supabase.from("credit_balances").select("balance");
        if (teamId) {
            query = query.eq("team_id", teamId);
        } else {
            query = query.eq("user_id", user.id).is("team_id", null);
        }

        const { data: balanceData, error: balanceError } = await query.single();
        if (balanceError || !balanceData) {
            return NextResponse.json({ error: "Balance not found" }, { status: 404 });
        }

        const newBalance = (balanceData.balance || 0) + amount;

        let updateQuery = supabase.from("credit_balances").update({ balance: newBalance });
        if (teamId) {
            updateQuery = updateQuery.eq("team_id", teamId);
        } else {
            updateQuery = updateQuery.eq("user_id", user.id).is("team_id", null);
        }

        const { error: updateError } = await updateQuery;

        if (updateError) {
            console.error("Refund update error:", updateError);
            return NextResponse.json({ error: "Failed to process refund" }, { status: 500 });
        }

        return NextResponse.json({ success: true, newBalance });
    } catch (error: any) {
        console.error("Refund API Error:", error);
        return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
    }
}
