
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { sendOrderConfirmation } from '@/lib/email';
import { getSignedUrl } from '@/lib/minio';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('paddle-signature') || '';

  // Verify webhook signature
  const expectedSignature = crypto.createHmac('sha256', process.env.PADDLE_WEBHOOK_SECRET!)
    .update(body)
    .digest('hex');

  if (signature !== expectedSignature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(body);

  if (event.event_type !== 'transaction_completed') {
    return NextResponse.json({ success: true });
  }

  const transactionId = event.data.id;
  const orderId = event.data.custom_data?.orderId;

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
    .update({ status: 'completed', payment_id: transactionId })
    .eq('id', orderId);

  if (updateError) {
    console.error('Update error:', updateError);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }

  // Fetch order and ebook
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select(`
      email,
      ebook_id
    `)
    .eq('id', orderId)
    .single();

  if (orderError || !order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }

  const { data: ebook, error: ebookError } = await supabase
    .from('ebooks')
    .select('pdf_file_url, epub_file_url, mobi_file_url')
    .eq('id', order.ebook_id)
    .single();

  if (ebookError || !ebook) {
    return NextResponse.json({ error: 'Ebook not found' }, { status: 404 });
  }

  // Generate signed URLs
  const bucket = 'ebooks';
  const expiry = 24 * 60 * 60 * 1000;

  const pdfUrl = ebook.pdf_file_url ? await getSignedUrl(bucket, ebook.pdf_file_url, expiry) : null;
  const epubUrl = ebook.epub_file_url ? await getSignedUrl(bucket, ebook.epub_file_url, expiry) : null;
  const mobiUrl = ebook.mobi_file_url ? await getSignedUrl(bucket, ebook.mobi_file_url, expiry) : null;

  // Send confirmation email
  await sendOrderConfirmation(order.email, orderId, { pdf: pdfUrl!, epub: epubUrl ?? undefined, mobi: mobiUrl ?? undefined });

  return NextResponse.json({ success: true });
}