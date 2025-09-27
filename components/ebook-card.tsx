import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Ebook } from '@/lib/supabase';

interface EbookCardProps {
  ebook: Ebook;
}

export function EbookCard({ ebook }: EbookCardProps) {
  const { id, title, description, price, cover_image_url, slug } = ebook;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <Image
          src={cover_image_url || '/placeholder.svg'}
          alt={title}
          width={300}
          height={400}
          className="w-full h-48 object-cover rounded-lg"
        />
        <CardTitle className="mt-4 text-xl font-bold">{title}</CardTitle>
        <CardDescription className="text-sm line-clamp-3">{description}</CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <div className="text-2xl font-bold text-green-600 mb-4">${price.toFixed(2)}</div>
        <Link href={`/ebooks/${slug}`}>
          <Button className="w-full">View Details</Button>
        </Link>
      </CardContent>
    </Card>
  );
}