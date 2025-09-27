import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { getSignedUrl } from '@/lib/minio';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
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

  const { data: ebook, error } = await supabase
    .from('ebooks')
    .select('sample_file_url')
    .eq('slug', params.slug)
    .eq('is_active', true)
    .single();

  if (error || !ebook || !ebook.sample_file_url) {
    return NextResponse.json({ error: 'Sample not found' }, { status: 404 });
  }

  const bucket = 'ebooks';
  const expiry = 24 * 60 * 60 * 1000; // 24 hours for samples

  const sampleUrl = await getSignedUrl(bucket, ebook.sample_file_url, expiry);

  return NextResponse.json({ sampleUrl });
}