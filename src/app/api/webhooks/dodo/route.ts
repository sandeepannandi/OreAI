import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/utils/supabase/admin';

export async function POST(req: Request) {
  try {
    const body = await req.text();
    
    // 1. Extract Dodo Webhook Headers
    const webhookId = req.headers.get('webhook-id');
    const signature = req.headers.get('webhook-signature');
    const timestamp = req.headers.get('webhook-timestamp');
    const webhookSecret = process.env.DODO_WEBHOOK_SECRET;

    if (!webhookId || !signature || !timestamp || !webhookSecret) {
      console.error('[Dodo Webhook] Missing headers or secret');
      return new NextResponse('Missing headers', { status: 400 });
    }

    // 2. Verify Signature
    // Format: webhook-id.webhook-timestamp.raw_payload
    const signedMessage = `${webhookId}.${timestamp}.${body}`;
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(signedMessage)
      .digest('hex');

    // Timing-safe comparison to prevent timing attacks
    const isSignatureValid = crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );

    if (!isSignatureValid) {
      console.error('[Dodo Webhook] Invalid signature');
      return new NextResponse('Invalid signature', { status: 401 });
    }

    // 3. Parse Payload
    const payload = JSON.parse(body);
    const eventType = payload.type;
    const { data } = payload;

    console.log(`[Dodo Webhook] Received ${eventType}`, { webhookId });

    // 4. Idempotency Check (Check if we already processed this event)
    const { data: existingEvent } = await supabaseAdmin
      .from('processed_webhook_events')
      .select('id')
      .eq('id', webhookId)
      .single();

    if (existingEvent) {
      console.log(`[Dodo Webhook] Event ${webhookId} already processed, skipping.`);
      return NextResponse.json({ processed: true });
    }

    // 5. Handle Events
    switch (eventType) {
      case 'subscription.active':
      case 'subscription.renewed': {
        const { 
          subscription_id, 
          customer_id, 
          status, 
          product_id, 
          next_billing_date,
          metadata 
        } = data;

        const userId = metadata?.user_id;

        if (!userId) {
          console.error('[Dodo Webhook] No user_id in metadata');
          return new NextResponse('No user_id found', { status: 400 });
        }

        // Fetch plan details from our pricing table (check both monthly and annual columns)
        const { data: plan } = await supabaseAdmin
          .from('pricing_plans')
          .select('*')
          .or(`dodo_product_id.eq.${product_id},dodo_annual_product_id.eq.${product_id}`)
          .single();

        if (!plan) {
          console.error(`[Dodo Webhook] Plan not found for product ID: ${product_id}`);
          return new NextResponse('Plan not found', { status: 400 });
        }

        // A. Upsert Subscription
        await supabaseAdmin.from('subscriptions').upsert({
          user_id: userId,
          plan_id: plan.id,
          status: status,
          dodo_subscription_id: subscription_id,
          current_period_end: next_billing_date,
          updated_at: new Date().toISOString()
        }, { onConflict: 'dodo_subscription_id' });

        // B. Update User's Plan and Dodo Customer ID
        await supabaseAdmin.from('users').update({
          plan: plan.id,
          dodo_customer_id: customer_id,
          updated_at: new Date().toISOString()
        }).eq('id', userId);

        // C. Grant/Reset Credits for the new period
        // We use an upsert for credit_balances
        const { data: balance, error: balanceError } = await supabaseAdmin
          .from('credit_balances')
          .upsert({
            user_id: userId,
            total_credits: plan.monthly_credits,
            balance: plan.monthly_credits, // Reset balance to full on renewal
            used_credits: 0,
            chat_message_count: 0, // Reset chat counter
            period_start: new Date().toISOString(),
            period_end: next_billing_date,
            updated_at: new Date().toISOString()
          }, { onConflict: 'user_id' })
          .select()
          .single();

        if (balanceError) {
          console.error('[Dodo Webhook] Balance update error', balanceError);
          throw balanceError;
        }

        // D. Create Transaction Record
        await supabaseAdmin.from('credit_transactions').insert({
          user_id: userId,
          type: 'grant',
          amount: plan.monthly_credits,
          balance_after: plan.monthly_credits,
          description: `Credit grant for ${plan.name} (${eventType})`,
          reference_type: 'subscription',
          reference_id: subscription_id
        });

        break;
      }

      case 'subscription.cancelled': {
        const { subscription_id } = data;
        await supabaseAdmin.from('subscriptions')
          .update({ 
            status: 'canceled',
            updated_at: new Date().toISOString() 
          })
          .eq('dodo_subscription_id', subscription_id);
        break;
      }

      case 'payment.succeeded': {
        const { payment_id, amount, currency, customer_id, subscription_id } = data;
        
        // Find human user by customer id
        const { data: user } = await supabaseAdmin
          .from('users')
          .select('id')
          .eq('dodo_customer_id', customer_id)
          .single();

        if (user) {
          await supabaseAdmin.from('payment_history').insert({
            user_id: user.id,
            amount: amount,
            currency: currency,
            status: 'succeeded',
            payment_provider: 'dodo',
            provider_payment_id: payment_id,
            description: 'Subscription Payment'
          });
        }
        break;
      }

      default:
        console.log(`[Dodo Webhook] Unhandled event: ${eventType}`);
    }

    // 6. Log event as processed (Idempotency)
    await supabaseAdmin.from('processed_webhook_events').insert({ id: webhookId });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('[Dodo Webhook Error]:', err.message);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
