'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface CartItemProps {
  id: string;
  title: string;
  price: number;
  quantity: number;
  onRemove: (id: string) => void;
}

export function CartItem({ id, title, price, quantity, onRemove }: CartItemProps) {
  const total = price * quantity;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-600">Quantity: {quantity}</p>
          <p className="text-lg font-bold">${total.toFixed(2)}</p>
        </div>
        <Button variant="outline" onClick={() => onRemove(id)}>
          Remove
        </Button>
      </CardContent>
    </Card>
  );
}