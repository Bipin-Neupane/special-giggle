import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { createId } from '@paralleldrive/cuid2';
import { stripeClient, paddleClient } from '@/lib/payments';
import paypal from '@paypal/checkout-server-sdk';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, ebook_id, amount, payment_provider } = body;

  if (!email || !ebook_id || !amount || !payment_provider) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
      },
    }
  );

  // Fetch ebook to verify
  const { data: ebook, error: ebookError } = await supabase
    .from('ebooks')
    .select('price')
    .eq('id', ebook_id)
    .single();

  if (ebookError || !ebook) {
    return NextResponse.json({ error: 'Ebook not found' }, { status: 404 });
  }

  if (ebook.price !== amount) {
    return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
  }

  // Create order
  const downloadToken = createId();

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      email,
      ebook_id,
      payment_provider,
      amount,
      download_token: downloadToken,
      download_expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    })
    .select()
    .single();

  if (orderError) {
    return NextResponse.json({ error: orderError.message }, { status: 500 });
  }

  let paymentData = null;

  if (payment_provider === 'stripe') {
    const paymentIntent = await stripeClient.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      metadata: {
        orderId: order.id,
      },
    });

    paymentData = { client_secret: paymentIntent.client_secret, id: paymentIntent.id };
  } else if (payment_provider === 'paddle') {
    const transaction = await paddleClient.transaction.create({
      items: [
        {
          price_id: 'pri_ebook', // Assume price ID configured
          quantity: 1,
        },
      ],
      customer_email: email,
      metadata: {
        orderId: order.id,
      },
    });

    paymentData = { transaction_id: transaction.data.id };
  } else if (payment_provider === 'paypal') {
    const environment = new paypal.core.SandboxEnvironment(
      process.env.PAYPAL_CLIENT_ID!,
      process.env.PAYPAL_CLIENT_SECRET!
    );
    const client = new paypal.core.PayPalHttpClient(environment);

    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [
        {
          amount: {
            currency_code: 'USD',
            value: amount.toFixed(2),
          },
          custom_id: order.id,
        },
      ],
    });

    const response = await client.execute(request);
    paymentData = { order_id: response.result.id, approve_url: response.result.links.find((link: { rel: string; href: string }) => link.rel === 'approve')?.href };
  }

  // Update order with payment ID
  await supabase
    .from('orders')
    .update({ payment_id: paymentData?.id || paymentData?.transaction_id || paymentData?.order_id })
    .eq('id', order.id);

  return NextResponse.json({ order, paymentData });
}