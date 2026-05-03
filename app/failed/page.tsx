'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { XCircle, RefreshCw, ArrowLeft } from 'lucide-react';

export default function FailedPage() {
  const [orderRef, setOrderRef] = useState<string>('');
  const { addItem } = useCart();

  useEffect(() => {
    const ref = localStorage.getItem('lastOrderRef');
    const pendingCart = localStorage.getItem('pendingCart');
    
    if (ref) {
      setOrderRef(ref);
    }
    
    // Restore cart items from pendingCart
    if (pendingCart) {
      const restoredItems = JSON.parse(pendingCart);
      restoredItems.forEach((item: any) => addItem(item));
      localStorage.removeItem('pendingCart');
    }
  }, [addItem]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card rounded-xl border border-destructive/30 p-8 text-center">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <XCircle className="w-20 h-20 text-destructive" />
            <div className="absolute inset-0 animate-pulse rounded-full bg-destructive/20" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">Payment Failed</h1>
        <p className="text-muted-foreground mb-6">
          Unfortunately, your payment could not be processed. Your cart has been restored with your items.
        </p>

        {orderRef && (
          <div className="bg-secondary/10 rounded-lg p-4 mb-6">
            <p className="text-xs text-muted-foreground mb-1">Order Reference</p>
            <p className="text-sm font-mono font-semibold text-foreground break-all">
              {orderRef}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <Link href="/checkout" className="block">
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </Link>
          <Link href="/" className="block">
            <Button variant="outline" className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        <p className="text-xs text-muted-foreground mt-6">
          If the problem persists, please contact support.
        </p>
      </div>
    </div>
  );
}