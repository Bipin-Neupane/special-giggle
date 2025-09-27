import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">About Us</h1>
      <p className="text-lg mb-4">
        Welcome to our personal development ebooks platform. We provide high-quality educational content to help you grow and succeed.
      </p>
      <Button asChild>
        <Link href="/ebooks">Browse Ebooks</Link>
      </Button>
    </div>
  );
}