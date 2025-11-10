'use client'

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@heroui/react"

interface Product {
  id: number
  title: string
  price: number
  description: string
  images: string[]
  qty?: number
}

interface ProductDetailsProps {
  onAdd?: (product: Product) => void
}

export default function ProductDetails({ onAdd }: ProductDetailsProps) {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="text-center mt-10 text-gray-400">Loading...</p>
  if (!product) return <p className="text-center mt-10 text-red-400">Product not found</p>

  return (
    <main className="min-h-screen bg-gray-900 text-white py-20 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-96 object-cover rounded-2xl shadow-lg"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
          <p className="text-lg text-gray-300 mb-4">{product.description}</p>
          <p className="text-2xl font-semibold text-cyan-400 mb-6">${product.price}</p>

          <Button
            color="primary"
            size="lg"
            onClick={() => {
              if (onAdd && product) {
                onAdd({ ...product, qty: 1 })
                alert("Added to cart!")
              }
            }}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </main>
  )
}
