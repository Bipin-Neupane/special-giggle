'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function Success() {
  const router = useRouter();

  useEffect(() => {
    // Check if payment was successful, perhaps from localStorage or query params
    const paymentStatus = localStorage.getItem('paymentStatus');
    if (paymentStatus !== 'success') {
      router.push('/checkout');
    }
  }, [router]);

  return (
    <div className="container mx-auto px-4 py-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
      <p className="text-lg mb-8">Thank you for your purchase. Check your email for download instructions.</p>
      <Button onClick={() => router.push('/ebooks')}>Browse Ebooks</Button>
    </div>
  );
}