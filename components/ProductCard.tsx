'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/data/products';
import { ShoppingCart, Star, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();

  const isPopular = product.price >= 30;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
    setQuantity(1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="group relative bg-card rounded-2xl border border-border overflow-hidden hover-lift hover:border-primary/30">
      {/* Image Container */}
      <div className="relative w-full h-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground">
            {product.category}
          </span>
          {isPopular && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground flex items-center gap-1 w-fit">
              <Star className="w-3 h-3 fill-current" />
              Popular
            </span>
          )}
        </div>

        {/* Quick Add Button on Hover */}
        <div className="absolute bottom-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleAddToCart}
            className="p-3 rounded-full bg-white/90 hover:bg-primary hover:text-primary-foreground shadow-lg backdrop-blur-sm transition-all hover:scale-110"
          >
            {isAdded ? (
              <Sparkles className="w-5 h-5 text-primary" />
            ) : (
              <ShoppingCart className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold gradient-text">
              XAF {product.price.toFixed(2)}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <select
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="h-9 px-3 text-sm bg-muted/50 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all cursor-pointer"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
            <Button
              size="sm"
              onClick={handleAddToCart}
              className={`px-4 rounded-lg font-medium transition-all ${
                isAdded 
                  ? 'bg-green-500 hover:bg-green-500 text-white' 
                  : 'bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground'
              }`}
            >
              {isAdded ? 'Added!' : 'Add'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}