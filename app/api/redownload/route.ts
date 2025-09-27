import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { getSignedUrl } from '@/lib/minio';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email } = body;

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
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

  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      id,
      ebook_id,
      status,
      download_token,
      download_expires_at
    `)
    .eq('email', email)
    .eq('status', 'completed');

  if (error || !orders || orders.length === 0) {
    return NextResponse.json({ error: 'No orders found for this email' }, { status: 404 });
  }

  // Find the most recent order
  const recentOrder = orders[0];

  if (new Date(recentOrder.download_expires_at) < new Date()) {
    // Extend expiry if needed
    const newExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    await supabase
      .from('orders')
      .update({ download_expires_at: newExpiry })
      .eq('id', recentOrder.id);
  }

  // Get ebook
  const { data: ebook, error: ebookError } = await supabase
    .from('ebooks')
    .select('pdf_file_url, epub_file_url, mobi_file_url')
    .eq('id', recentOrder.ebook_id)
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

  return NextResponse.json({
    pdfUrl,
    epubUrl,
    mobiUrl,
  });
}