import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { getSignedUrl } from '@/lib/minio';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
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

  const { data: order, error } = await supabase
    .from('orders')
    .select(`
      id,
      ebook_id,
      status,
      download_expires_at
    `)
    .eq('download_token', token)
    .single();

  if (error || !order) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 404 });
  }

  if (order.status !== 'completed') {
    return NextResponse.json({ error: 'Order not completed' }, { status: 400 });
  }

  if (new Date(order.download_expires_at) < new Date()) {
    return NextResponse.json({ error: 'Token expired' }, { status: 400 });
  }

  // Get ebook to get file paths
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
  const expiry = 24 * 60 * 60 * 1000; // 24 hours

  const pdfUrl = ebook.pdf_file_url ? await getSignedUrl(bucket, ebook.pdf_file_url, expiry) : null;
  const epubUrl = ebook.epub_file_url ? await getSignedUrl(bucket, ebook.epub_file_url, expiry) : null;
  const mobiUrl = ebook.mobi_file_url ? await getSignedUrl(bucket, ebook.mobi_file_url, expiry) : null;

  // Update download count
  await supabase
    .from('orders')
    .update({ download_count: (order.download_count || 0) + 1 })
    .eq('id', order.id);

  return NextResponse.json({
    pdfUrl,
    epubUrl,
    mobiUrl,
  });
}