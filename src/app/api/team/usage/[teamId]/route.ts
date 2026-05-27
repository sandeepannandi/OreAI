import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ teamId: string }> }
) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { teamId } = await params;

    // 1. RBAC Check: Ensure user is an Admin of this team
    const { data: member, error: memberError } = await supabase
      .from('team_members')
      .select('role')
      .eq('team_id', teamId)
      .eq('user_id', user.id)
      .single();

    if (memberError || member?.role !== 'Admin') {
      return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
    }

    // 2. Get the current period start for the team
    const { data: balance, error: balanceError } = await supabase
      .from('credit_balances')
      .select('period_start')
      .eq('team_id', teamId)
      .single();

    if (balanceError || !balance?.period_start) {
       return NextResponse.json({ error: "Could not find team balance cycle" }, { status: 404 });
    }

    // 3. Aggregate usage by member from credit_transactions
    // Sum the absolute values of deductions
    const { data: usageData, error: usageError } = await supabase
      .from('credit_transactions')
      .select(`
        user_id,
        amount,
        users:user_id (
          full_name,
          email
        )
      `)
      .eq('team_id', teamId)
      .eq('type', 'deduction')
      .gte('created_at', balance.period_start);

    if (usageError) {
      console.error("Error fetching usage data:", usageError);
      return NextResponse.json({ error: "Failed to fetch usage data" }, { status: 500 });
    }

    // 4. Manually group and sum (PostgREST is limited for complex GROUP BY with joins)
    const aggregatedUsage: Record<string, any> = {};

    usageData?.forEach((tx: any) => {
      const uid = tx.user_id;
      if (!aggregatedUsage[uid]) {
        aggregatedUsage[uid] = {
          user_id: uid,
          name: tx.users?.full_name || tx.users?.email || "Unknown User",
          email: tx.users?.email,
          credits_spent: 0
        };
      }
      aggregatedUsage[uid].credits_spent += Math.abs(tx.amount);
    });

    // Convert to array and sort by usage
    const result = Object.values(aggregatedUsage).sort((a: any, b: any) => b.credits_spent - a.credits_spent);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error("Usage API Route Error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch team usage" }, { status: 500 });
  }
}
