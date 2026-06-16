import { createClient } from '@/utils/supabase/server';
import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    // 1. Get current user session
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // 2. Find active subscription
    const { data: subscription, error: subError } = await supabaseAdmin
      .from('subscriptions')
      .select('dodo_subscription_id')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .maybeSingle();

    if (subError || !subscription) {
      return new NextResponse('No active subscription found', { status: 404 });
    }

    // 3. Call Dodo to cancel at end of period
    const isTest = process.env.NEXT_PUBLIC_DODO_IS_LIVE !== 'true';
    const baseUrl = isTest ? 'https://test.dodopayments.com' : 'https://live.dodopayments.com';
    
    const response = await fetch(`${baseUrl}/subscriptions/${subscription.dodo_subscription_id}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${process.env.DODO_PAYMENTS_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        cancel_at_next_billing_date: true,
      }),
    });

    const dodoData = await response.json();

    if (!response.ok) {
      console.error('[Subscription Cancel API] Dodo Error:', dodoData);
      return new NextResponse(dodoData.message || 'Error cancelling subscription', { status: 500 });
    }

    // 4. Update our DB to reflect "Canceled" but we'll wait for the webhook 
    // to actually flip the plan to 'free' when the period ends.
    // For now, we'll mark the status as 'cancelling' so UI knows it's pending.
    await supabaseAdmin.from('subscriptions').update({
        status: 'cancelling', // Custom status for pending cancellation
        updated_at: new Date().toISOString()
    }).eq('dodo_subscription_id', subscription.dodo_subscription_id);

    return NextResponse.json({ success: true, message: 'Subscription will end at the end of the current period.' });

  } catch (err: any) {
    console.error('[Subscription Cancel API Error]:', err.message);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
