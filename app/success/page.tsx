'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { CheckCircle, Package, Sparkles } from 'lucide-react';

export default function SuccessPage() {
  const [orderRef, setOrderRef] = useState<string>('');
  const [orderTotal, setOrderTotal] = useState<string>('');
  const { clearCart } = useCart();

  useEffect(() => {
    const ref = localStorage.getItem('lastOrderRef');
    const total = localStorage.getItem('lastOrderTotal');
    
    if (ref) {
      setOrderRef(ref);
      setOrderTotal(total || '0');
      // Clear cart only AFTER showing success
      clearCart();
      // Clean up localStorage
      localStorage.removeItem('lastOrderRef');
      localStorage.removeItem('lastOrderTotal');
      localStorage.removeItem('pendingCart');
    }
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card rounded-lg border border-border p-8 text-center">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <CheckCircle className="w-20 h-20 text-primary" />
            <div className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h1>
        <p className="text-muted-foreground mb-6">
          Thank you for your order. Your stickers are on the way!
        </p>

        {orderRef && (
          <div className="bg-secondary/10 rounded-lg p-4 mb-6">
            <p className="text-xs text-muted-foreground mb-1">Order Reference</p>
            <p className="text-sm font-mono font-semibold text-foreground break-all">
              {orderRef}
            </p>
          </div>
        )}

        <p className="text-sm text-muted-foreground mb-6">
          A confirmation email has been sent to your inbox. You can track your order using the reference number above.
        </p>

        <Link href="/" className="block">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
}
