import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { stripeClient } from '@/lib/payments';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { orderId } = body;

  if (!orderId) {
    return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        get: () => undefined,
      },
    }
  );

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('payment_provider, payment_id, status')
    .eq('id', orderId)
    .single();

  if (orderError || !order || order.status !== 'completed') {
    return NextResponse.json({ error: 'Order not found or not refundable' }, { status: 400 });
  }

  let refundId = null;

  if (order.payment_provider === 'stripe') {
    const refund = await stripeClient.refunds.create({
      payment_intent: order.payment_id,
    });
    refundId = refund.id;
  } else if (order.payment_provider === 'paddle') {
    // Paddle refund via API
    // await paddleClient.refund.create({ transaction_id: order.payment_id });
    // refundId = refund.id;
    return NextResponse.json({ error: 'Paddle refunds not implemented' }, { status: 501 });
  } else if (order.payment_provider === 'paypal') {
    // PayPal refund via API
    // await paypalClient.refund(order.payment_id);
    // refundId = refund.id;
    return NextResponse.json({ error: 'PayPal refunds not implemented' }, { status: 501 });
  }

  // Update order status
  const { error: updateError } = await supabase
    .from('orders')
    .update({ status: 'refunded', payment_id: refundId })
    .eq('id', orderId);

  if (updateError) {
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }

  return NextResponse.json({ success: true, refundId });
}