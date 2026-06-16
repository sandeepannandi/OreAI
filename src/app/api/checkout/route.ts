import { createClient } from '@/utils/supabase/server';
import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { planId, billingCycle } = await req.json();
    
    // 1. Get current user session
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // 2. Lookup plan details (specifically the dodo_product_id)
    // billingCycle should be 'monthly' or 'annual'
    const { data: plan, error: planError } = await supabaseAdmin
      .from('pricing_plans')
      .select('dodo_product_id, dodo_annual_product_id, name')
      .eq('id', planId)
      .single();

    if (planError) {
      console.error('[Checkout API] Plan not found', planError);
      return new NextResponse('Plan configuration missing', { status: 400 });
    }

    // Select the correct product ID based on billing cycle
    const dodoProductId = billingCycle === 'annual' 
      ? plan.dodo_annual_product_id 
      : plan.dodo_product_id;

    if (!dodoProductId) {
      console.error(`[Checkout API] Missing Dodo ID for ${planId} (${billingCycle})`);
      return new NextResponse('Product ID not configured for this billing cycle', { status: 400 });
    }

    // 3. Create Dodo Checkout Session
    const isTest = process.env.NEXT_PUBLIC_DODO_IS_LIVE !== 'true';
    const baseUrl = isTest ? 'https://test.dodopayments.com' : 'https://live.dodopayments.com';
    
    const response = await fetch(`${baseUrl}/checkouts`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.DODO_PAYMENTS_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        product_cart: [
          {
            product_id: dodoProductId,
            quantity: 1,
          },
        ],
        customer: {
          email: user.email,
          name: user.user_metadata?.full_name || user.email?.split('@')[0],
        },
        return_url: `${req.headers.get('origin')}/brand?success=true`,
        metadata: {
          user_id: user.id,
          plan_id: planId,
        },
      }),
    });

    const dodoData = await response.json();

    if (!response.ok) {
      console.error('[Checkout API] Dodo Error:', dodoData);
      return new NextResponse(dodoData.message || 'Payment provider error', { status: 500 });
    }

    return NextResponse.json({ 
      url: dodoData.checkout_url 
    });

  } catch (err: any) {
    console.error('[Checkout API Error]:', err.message);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
