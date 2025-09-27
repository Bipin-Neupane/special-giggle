import { stripeClient } from '@/lib/payments';
import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { sendOrderConfirmation } from '@/lib/email';
import { getSignedUrl } from '@/lib/minio';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature')!;

  let event;

  try {
    event = stripeClient.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook signature verification failed.` }, { status: 400 });
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
      },
    }
  );

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      const orderId = paymentIntent.metadata.orderId;

      if (orderId) {
        await supabase
          .from('orders')
          .update({ status: 'completed', payment_id: paymentIntent.id })
          .eq('id', orderId);

        // Fetch order and ebook for email
        const { data: order, error: orderError } = await supabase
          .from('orders')
          .select(`
            email,
            ebook_id
          `)
          .eq('id', orderId)
          .single();

        if (orderError || !order) {
          console.error('Order not found for email');
        } else {
          const { data: ebook, error: ebookError } = await supabase
            .from('ebooks')
            .select('pdf_file_url, epub_file_url, mobi_file_url')
            .eq('id', order.ebook_id)
            .single();

          if (ebookError || !ebook) {
            console.error('Ebook not found for email');
          } else {
            // Generate signed URLs
            const bucket = 'ebooks';
            const expiry = 24 * 60 * 60 * 1000;

            const pdfUrl = ebook.pdf_file_url ? await getSignedUrl(bucket, ebook.pdf_file_url, expiry) : null;
            const epubUrl = ebook.epub_file_url ? await getSignedUrl(bucket, ebook.epub_file_url, expiry) : null;
            const mobiUrl = ebook.mobi_file_url ? await getSignedUrl(bucket, ebook.mobi_file_url, expiry) : null;

            // Send confirmation email
            await sendOrderConfirmation(order.email, orderId, { pdf: pdfUrl!, epub: epubUrl ?? undefined, mobi: mobiUrl ?? undefined });
          }
        }
      }
      break;
    // Add other event types as needed
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return NextResponse.json({ received: true });
}