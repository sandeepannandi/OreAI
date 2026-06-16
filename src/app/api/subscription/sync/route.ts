import { createClient } from '@/utils/supabase/server';
import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { subscription_id } = await req.json();

    if (!subscription_id) {
      return new NextResponse('Subscription ID is required', { status: 400 });
    }

    // 1. Authenticate user
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    console.log(`[Subscription Sync] Manually syncing subscription ${subscription_id} for user ${user.id}`);

    // 2. Fetch subscription details directly from Dodo Payments
    const isTest = process.env.NEXT_PUBLIC_DODO_IS_LIVE !== 'true';
    const baseUrl = isTest ? 'https://test.dodopayments.com' : 'https://live.dodopayments.com';
    
    const response = await fetch(`${baseUrl}/subscriptions/${subscription_id}`, {
      headers: {
        'Authorization': `Bearer ${process.env.DODO_PAYMENTS_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('[Subscription Sync] Dodo API Error:', errorData);
      return new NextResponse(errorData.message || 'Failed to fetch subscription from Dodo', { status: response.status });
    }

    const dodoData = await response.json();
    const { status, product_id, next_billing_date, customer_id } = dodoData;

    // 3. Find the plan in our database
    const { data: plan } = await supabaseAdmin
      .from('pricing_plans')
      .select('*')
      .or(`dodo_product_id.eq."${product_id}",dodo_annual_product_id.eq."${product_id}"`)
      .single();

    if (!plan) {
      console.error(`[Subscription Sync] Plan not found for product ID: ${product_id}`);
      return new NextResponse('Plan configuration not found', { status: 404 });
    }

    // 4. Update User's plan column
    await supabaseAdmin.from('users').update({
      plan: plan.id,
      dodo_customer_id: customer_id,
      updated_at: new Date().toISOString()
    }).eq('id', user.id);

    // 5. Cleanup old active subscriptions
    await supabaseAdmin.from('subscriptions')
      .update({ status: 'canceled', updated_at: new Date().toISOString() })
      .eq('user_id', user.id)
      .neq('dodo_subscription_id', subscription_id)
      .in('status', ['active', 'cancelling', 'Active', 'Cancelling']);

    // 6. Upsert the current subscription record
    await supabaseAdmin.from('subscriptions').upsert({
      user_id: user.id,
      plan_id: plan.id,
      status: status,
      dodo_subscription_id: subscription_id,
      current_period_end: next_billing_date,
      updated_at: new Date().toISOString()
    }, { onConflict: 'dodo_subscription_id' });

    // 7. Credits Sync (Check if we need to grant/reset)
    const { data: currentBalance } = await supabaseAdmin
      .from('credit_balances')
      .select('total_credits')
      .eq('user_id', user.id)
      .maybeSingle();

    const isPlanChange = !currentBalance || currentBalance.total_credits !== plan.credits_monthly;
    
    // For manual sync, we usually want to ensure credits are correct
    const balanceUpdate: any = {
      user_id: user.id,
      total_credits: plan.credits_monthly,
      period_end: next_billing_date,
      updated_at: new Date().toISOString()
    };

    if (isPlanChange) {
      balanceUpdate.balance = plan.credits_monthly;
      balanceUpdate.used_credits = 0;
      balanceUpdate.chat_message_count = 0;
      balanceUpdate.period_start = new Date().toISOString();
    }

    await supabaseAdmin
      .from('credit_balances')
      .upsert(balanceUpdate, { onConflict: 'user_id' });

    console.log(`[Subscription Sync] Successful manual sync for ${user.id} to plan ${plan.id}`);

    return NextResponse.json({ 
      success: true, 
      plan: plan.id,
      status: status
    });

  } catch (err: any) {
    console.error('[Subscription Sync API Error]:', err.message);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
