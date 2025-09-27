import { Button } from '@/components/ui/button';
import { EbookCard } from '@/components/ebook-card';
import { createClient } from '@/lib/supabase-server';
import { Ebook } from '@/lib/supabase';
import { unstable_cache } from 'next/cache';

const getEbooks = unstable_cache(
  async () => {
    const supabase = createClient();
    const { data: ebooks, error } = await supabase
      .from('ebooks')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching ebooks:', error);
      return [];
    }

    return ebooks || [];
  },
  ['ebooks'],
  { revalidate: 3600 } // Cache for 1 hour
);

export default async function Ebooks() {
  let ebooks: Ebook[] = [];

  try {
    ebooks = await getEbooks();
  } catch (error) {
    console.error('Error fetching ebooks:', error);
    ebooks = [];
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Our Ebooks</h1>
        <Button>Filter</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ebooks.length > 0 ? (
          ebooks.map((ebook) => (
            <EbookCard key={ebook.id} ebook={ebook} />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">No ebooks available at the moment.</p>
        )}
      </div>
    </div>
  );
}