'use client'
import { Button } from "@heroui/react"

interface Product {
  id: number
  title: string
  price: number
  images: string[]
  description: string
  qty?: number
}

interface ProductDetailsProps {
  product: Product;
  onAdd?: (product: Product) => void;
}

export default function ProductDetails({ product, onAdd }: ProductDetailsProps) {
  return (
    <div className="grid md:grid-cols-2 gap-10">
      <img
        src={product.images[0]}
        alt={product.title}
        className="w-full h-96 object-cover rounded-2xl shadow-lg"
      />
      <div className="flex flex-col justify-center">
        <h1 className="text-3xl font-bold text-white">{product.title}</h1>
        <p className="text-slate-300 mt-3">{product.description}</p>
        <p className="text-xl font-semibold mt-5">${product.price}</p>
        {onAdd && (
          <Button color="primary" size="md" className="mt-6 w-fit" onClick={() => onAdd(product)}>
            Add to Cart
          </Button>
        )}
      </div>
    </div>
  )
}
