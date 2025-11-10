'use client'
import ProductCard from './ProductCard'

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
  description: string;
  qty?: number;
}

interface ProductGridProps {
  products: Product[];
  onAdd: (product: Product) => void;
}

export default function ProductGrid({ products, onAdd }: ProductGridProps) {
  return (
    <section className="container mx-auto px-6 py-16" id="products">
      <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}
