import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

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
    .select(`
      id,
      title,
      description,
      price,
      slug,
      cover_image_url,
      sample_file_url,
      pdf_file_url,
      epub_file_url,
      mobi_file_url,
      is_active,
      created_at
    `)
    .eq('slug', params.slug)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!ebook) {
    return NextResponse.json({ error: 'Ebook not found' }, { status: 404 });
  }

  return NextResponse.json(ebook);
}