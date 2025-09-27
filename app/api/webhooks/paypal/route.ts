
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { sendOrderConfirmation } from '@/lib/email';
import { getSignedUrl } from '@/lib/minio';
import * as paypal from '@paypal/paypal-server-sdk';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const headers = Object.fromEntries(request.headers.entries());

  const environment = new paypal.core.SandboxEnvironment(
    process.env.PAYPAL_CLIENT_ID!,
    process.env.PAYPAL_CLIENT_SECRET!
  );
  const client = new paypal.core.PayPalHttpClient(environment);

  // Verify webhook signature
  const verificationRequest = new paypal.notifications.WebhooksVerifySignatureRequest(body, headers);
  const verification = await client.execute(verificationRequest);
  if (verification.result.verification_status !== 'SUCCESS') {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = body;

  if (event.event_type !== 'PAYMENT.CAPTURE.COMPLETED') {
    return NextResponse.json({ success: true });
  }

  const orderId = event.resource.custom_id;

  if (!orderId) {
    return NextResponse.json({ error: 'No order ID' }, { status: 400 });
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

  // Update order status
  const { error: updateError } = await supabase
    .from('orders')
    .update({ status: 'completed' })
    .eq('id', orderId);

  if (updateError) {
    console.error('Error updating order status:', updateError);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }

  // Get order details and send confirmation
  const { data: order } = await supabase
    .from('orders')
    .select(`
      *,
      ebooks (
        title,
        price,
        pdf_file_url,
        epub_file_url,
        mobi_file_url
      )
    `)
    .eq('id', orderId)
    .single();

  if (order && order.ebooks) {
    const downloadLinks = {
      pdf: await getSignedUrl('ebooks', order.ebooks.pdf_file_url!, 24 * 60 * 60),
      epub: order.ebooks.epub_file_url ? await getSignedUrl('ebooks', order.ebooks.epub_file_url, 24 * 60 * 60) : undefined,
      mobi: order.ebooks.mobi_file_url ? await getSignedUrl('ebooks', order.ebooks.mobi_file_url, 24 * 60 * 60) : undefined,
    };

    await sendOrderConfirmation(order.email, orderId, downloadLinks);
  }

  return NextResponse.json({ success: true });
}