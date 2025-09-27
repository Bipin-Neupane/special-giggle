import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase-server';
import { Ebook } from '@/lib/supabase';

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient();

    const { data: ebooks, error } = await supabase
      .from('ebooks')
      .select(`
        id,
        title,
        description,
        price,
        slug,
        cover_image_url,
        sample_file_url,
        is_active,
        created_at,
        updated_at
      `)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching ebooks:', error);
      return NextResponse.json<ApiResponse<Ebook[]>>({ error: 'Failed to fetch ebooks' }, { status: 500 });
    }

    return NextResponse.json<ApiResponse<Ebook[]>>({ data: ebooks || [] });
  } catch (error) {
    console.error('Unexpected error in ebooks API:', error);
    return NextResponse.json<ApiResponse<Ebook[]>>({ error: 'Internal server error' }, { status: 500 });
  }
}