'use client'
import { Button } from '@heroui/react';

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
  description: string;
  qty?: number;
}

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <div className="bg-white/5 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
      <img
        src={product.images[0]}
        alt={product.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{product.title}</h3>
        <p className="text-slate-300 mt-1">${product.price}</p>
        <div className="mt-4 flex items-center justify-between">
          <Button color="primary" size="sm" onClick={() => onAdd(product)}>
            Add to Cart
          </Button>
          <a
            href={`/product/${product.id}`}
            className="text-slate-300 text-sm hover:text-white"
          >
            View
          </a>
        </div>
      </div>
    </div>
  );
}
