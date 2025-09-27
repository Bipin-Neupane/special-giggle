import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { EbookCard } from '@/components/ebook-card';
import { createClient } from '@/lib/supabase-server';
import { Ebook } from '@/lib/supabase';
import { unstable_cache } from 'next/cache';

export default async function Home() {
  const getFeaturedEbooks = unstable_cache(
    async () => {
      const supabase = createClient();
      const { data: ebooks } = await supabase
        .from('ebooks')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(3);

      return ebooks || [];
    },
    ['featured-ebooks'],
    { revalidate: 3600 } // Cache for 1 hour
  );

  let featuredEbooks: Ebook[] = [];

  try {
    featuredEbooks = await getFeaturedEbooks();
  } catch (error) {
    console.error('Error fetching featured ebooks:', error);
    // Fallback to empty array or static data if needed
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">
              Welcome to Personal Development Ebooks
            </h1>
            <p className="text-xl mb-8">
              Discover and purchase premium ebooks on personal growth and development.
            </p>
            <Link href="/ebooks">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                Browse Ebooks
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Ebooks */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Featured Ebooks
          </h2>
          {featuredEbooks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredEbooks.map((ebook) => (
                <EbookCard key={ebook.id} ebook={ebook} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No ebooks available at the moment.</p>
          )}
        </div>
      </section>
    </main>
  );
}
