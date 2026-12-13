import type { SupabaseClient } from "@supabase/supabase-js";

export type CreditCharge = {
    userId: string;
    teamId?: string | null;
    brandId?: string | null;
    action: string;
    amount: number;
    metadata?: Record<string, unknown>;
};

type ChargeResult =
    | { ok: true; newBalance: number | null }
    | { ok: false; insufficient: boolean; reason: string };

export async function getCreditBalance(
    supabase: SupabaseClient,
    userId: string,
    teamId?: string | null
): Promise<{ balance: number; error: string | null }> {
    let query = supabase.from("credit_balances").select("balance");
    if (teamId) {
        query = query.eq("team_id", teamId);
    } else {
        query = query.eq("user_id", userId).is("team_id", null);
    }

    const { data, error } = await query.single();
    return { balance: data?.balance ?? 0, error: error?.message ?? null };
}

// Takes the credits before the expensive work runs, so a generation can never
// be delivered without being paid for. The amount is the same number the
// caller checked against the balance, so the check and the charge always agree.
export async function chargeCredits(
    supabase: SupabaseClient,
    charge: CreditCharge
): Promise<ChargeResult> {
    const { data, error } = await supabase.rpc("deduct_credits_v2", {
        p_user_id: charge.userId,
        p_team_id: charge.teamId || null,
        p_brand_id: charge.brandId || null,
        p_action: charge.action,
        p_quality_credits: charge.amount,
        p_dimension_credits: 0,
        p_request_meta: charge.metadata || {},
    });

    if (error) {
        const reason = error.message || "Credit deduction failed";
        return { ok: false, insufficient: /insufficient|balance/i.test(reason), reason };
    }

    if (!data?.success) {
        const reason = data?.error || "Credit deduction failed";
        return { ok: false, insufficient: /insufficient|balance/i.test(reason), reason };
    }

    return { ok: true, newBalance: data.new_balance ?? null };
}

// Puts back exactly what chargeCredits took when the work fails afterwards.
export async function refundCredits(
    supabase: SupabaseClient,
    charge: CreditCharge,
    reason: string
): Promise<boolean> {
    const { data, error } = await supabase.rpc("refund_credits", {
        p_user_id: charge.userId,
        p_team_id: charge.teamId || null,
        p_amount: charge.amount,
        p_description: reason,
        p_reference_type: charge.action,
        p_reference_id: charge.brandId || null,
    });

    if (error || !data?.success) {
        console.error("Credit refund failed:", error || data?.error, {
            user: charge.userId,
            team: charge.teamId,
            amount: charge.amount,
            action: charge.action,
            reason,
        });
        return false;
    }

    return true;
}
