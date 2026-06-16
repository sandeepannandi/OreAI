import { createClient } from '@/utils/supabase/server';
import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // 1. Get current user session
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // 2. Get dodo_customer_id from users table
    let customerId: string;

    console.log('[Portal API] Fetching dodo_customer_id for user:', user.id);

    const { data: userData, error: userError } = await supabaseAdmin
      .from('users')
      .select('dodo_customer_id')
      .eq('id', user.id)
      .maybeSingle();

    if (userError || !userData?.dodo_customer_id) {
        console.log('[Portal API] dodo_customer_id missing in users table, trying fallback via subscriptions...');
        
        // Fallback: Check subscriptions table for dodo_subscription_id
        const { data: subData } = await supabaseAdmin
            .from('subscriptions')
            .select('dodo_subscription_id')
            .eq('user_id', user.id)
            .in('status', ['active', 'cancelling'])
            .maybeSingle();

        if (!subData?.dodo_subscription_id) {
            return new NextResponse(`Billing data not found. Please ensure your subscription is active.`, { status: 404 });
        }

        // Fetch subscription details from Dodo to get customer_id
        const isTest = process.env.NEXT_PUBLIC_DODO_IS_LIVE !== 'true';
        const baseUrl = isTest ? 'https://test.dodopayments.com' : 'https://live.dodopayments.com';
        
        const subResponse = await fetch(`${baseUrl}/subscriptions/${subData.dodo_subscription_id}`, {
            headers: { 'Authorization': `Bearer ${process.env.DODO_PAYMENTS_API_KEY}` }
        });

        if (!subResponse.ok) {
            return new NextResponse('Failed to recover billing details from provider.', { status: 500 });
        }

        const dodoSub = await subResponse.json();
        const recoveredCustomerId = dodoSub.customer_id;

        if (!recoveredCustomerId) {
            return new NextResponse('Could not identify customer record.', { status: 404 });
        }

        // Update users table so we don't have to do this again
        await supabaseAdmin.from('users').update({ dodo_customer_id: recoveredCustomerId }).eq('id', user.id);
        
        customerId = recoveredCustomerId;
    } else {
        customerId = userData.dodo_customer_id;
    }

    // 3. Create Customer Portal Session via Dodo Payments API
    const isTest = process.env.NEXT_PUBLIC_DODO_IS_LIVE !== 'true';
    const baseUrl = isTest ? 'https://test.dodopayments.com' : 'https://live.dodopayments.com';
    const portalUrl = new URL(`${baseUrl}/customers/${customerId}/customer-portal/session`);
    
    const response = await fetch(portalUrl.toString(), {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.DODO_PAYMENTS_API_KEY}`,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Dodo Portal Error Status:', response.status);
      console.error('Dodo Portal Error Body:', errorText);
      return new NextResponse(`Portal Error: ${errorText}`, { status: response.status });
    }

    const resData = await response.json();
    return NextResponse.json({ url: resData.link || resData.url });

  } catch (err) {
    console.error('Portal API Error:', err);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
