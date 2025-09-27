'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  const addToCart = (item: CartItem) => {
    const existingItem = cartItems.find((i) => i.id === item.id);
    if (existingItem) {
      setCartItems(cartItems.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
    localStorage.setItem('cart', JSON.stringify([...cartItems, { ...item, quantity: 1 }]));
  };

  const removeFromCart = (id: string) => {
    setCartItems(cartItems.filter((i) => i.id !== id));
    localStorage.setItem('cart', JSON.stringify(cartItems.filter((i) => i.id !== id)));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>${item.price}</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-between items-center">
                <div>
                  <p>Quantity: {item.quantity}</p>
                  <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <Button onClick={() => removeFromCart(item.id)} variant="outline">
                  Remove
                </Button>
              </CardContent>
            </Card>
          ))}
          <div className="text-xl font-bold mt-8">
            Total: ${total.toFixed(2)}
          </div>
          <Button className="mt-4">Proceed to Checkout</Button>
        </div>
      )}
    </div>
  );
}