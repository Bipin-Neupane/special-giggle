'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

export default function Checkout() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [email, setEmail] = useState('');
  const [paymentProvider, setPaymentProvider] = useState('stripe');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (cartItems.length === 0) {
      alert('Cart is empty');
      setLoading(false);
      return;
    }

    // Create order for each item if multiple, but for simplicity, assume single item or adjust
    const ebookId = cartItems[0].id; // Assume single for now

    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        ebook_id: ebookId,
        amount: total,
        payment_provider: paymentProvider,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('paymentStatus', 'success');
      localStorage.removeItem('cart');
      // For Stripe, use client_secret; for others, redirect or handle
      if (paymentProvider === 'stripe') {
        // Handle Stripe Elements or redirect to success
        router.push('/success');
      } else if (paymentProvider === 'paypal') {
        // Redirect to approve_url
        window.location.href = data.paymentData.approve_url;
      } else if (paymentProvider === 'paddle') {
        // Paddle JS SDK handle
        if (window.Paddle) {
          window.Paddle.Checkout.open({
            transactionId: data.paymentData.transaction_id,
          });
        } else {
          alert('Paddle SDK not loaded');
        }
      }
    } else {
      const error = await response.json();
      alert(error.error || 'Payment failed');
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return <div className="container mx-auto px-4 py-8">Your cart is empty. <Button onClick={() => router.push('/ebooks')}>Shop Now</Button></div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
          <CardContent>
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between mb-2">
                <span>{item.title} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="payment">Payment Method</Label>
                <Select value={paymentProvider} onValueChange={setPaymentProvider}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stripe">Stripe</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                    <SelectItem value="paddle">Paddle</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full" disabled={loading || !email || cartItems.length === 0}>
                {loading ? 'Processing...' : 'Complete Purchase'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}