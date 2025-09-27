import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        get: () => undefined,
      },
    }
  );

  const { data: ebooks, error } = await supabase
    .from('ebooks')
    .select('*');

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(ebooks);
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { id, title, description, price, slug, cover_image_url, sample_file_url, pdf_file_url, epub_file_url, mobi_file_url, is_active } = body;

  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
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

  const { data, error } = await supabase
    .from('ebooks')
    .update({
      title,
      description,
      price,
      slug,
      cover_image_url,
      sample_file_url,
      pdf_file_url,
      epub_file_url,
      mobi_file_url,
      is_active: is_active || true,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 200 });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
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

  const { error } = await supabase
    .from('ebooks')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, description, price, slug, cover_image_url, sample_file_url, pdf_file_url, epub_file_url, mobi_file_url, is_active } = body;

  if (!title || !description || !price || !slug) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {},
    }
  );

  const { data, error } = await supabase
    .from('ebooks')
    .insert({
      title,
      description,
      price,
      slug,
      cover_image_url,
      sample_file_url,
      pdf_file_url,
      epub_file_url,
      mobi_file_url,
      is_active: is_active || true,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}