// 'use client'

// import { useState, useEffect } from 'react'
// import Navbar from './components/Navbar'
// import ProductGrid from './components/ProductGrid'
// import HeroSection from './components/HeroSection'
// import CartDrawer from './components/CartDrawer'
// import Footer from './components/Footer'
// import LoginPage from './login/Page'
// import { user } from '@heroui/react'



// interface Product {
//   id: number;
//   title: string;
//   price: number;
//   images: string[];
//   description: string;
//   qty?: number;
// }

// export default function Home() {
//   const [products, setProducts] = useState<Product[]>([])
//   const [cart, setCart] = useState<Product[]>([])
//   const [cartOpen, setCartOpen] = useState(false)
  

//   useEffect(() => {
//     fetch('https://dummyjson.com/products?limit=100')
//       .then(res => res.json())
//       .then(data => setProducts(data.products))
//       .catch(err => console.error(err))
//   }, [])

//   const handleAdd = (product: Product) => {
//     if (!user) {
//       alert('Please login to add products to cart.')
//       return
//     }
//     setCart(prev => {
//       const exists = prev.find(p => p.id === product.id)
//       if (exists) return prev.map(p => p.id === product.id ? { ...p, qty: (p.qty || 1) + 1 } : p)
//       return [...prev, { ...product, qty: 1 }]
//     })
//   }

//   const handleUpdate = (id: number, qty: number) => {
//     if (qty <= 0) return handleRemove(id);
//     setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p))
//   }

//   const handleRemove = (id: number) => {
//     setCart(prev => prev.filter(p => p.id !== id))
//   }

//   const heroProduct = products[0]

//   return (
//     <main className="pt-20">
//       <Navbar onCartOpen={() => setCartOpen(true)} />
//       {!user ? (
//         <LoginPage />
//       ) : (
//         <>
//           <HeroSection product={heroProduct} />
//           <ProductGrid products={products} onAdd={handleAdd} />
//           <CartDrawer
//             open={cartOpen}
//             items={cart as any}
//             onClose={() => setCartOpen(false)}
//             onUpdate={handleUpdate}
//             onRemove={handleRemove}
//           />
//           <Footer />
//         </>
//       )}
//     </main>
//   )
// }




















'use client'

import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import ProductGrid from './components/ProductGrid'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'

interface Product {
  id: number
  title: string
  price: number
  images: string[]
  description: string
  qty?: number
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=8')
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.error(err))
  }, [])

  const handleAdd = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id)
      if (exists) return prev.map(p => p.id === product.id ? { ...p, qty: (p.qty || 1) + 1 } : p)
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const handleUpdate = (id: number, qty: number) => {
    if (qty <= 0) return handleRemove(id)
    setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p))
  }

  const handleRemove = (id: number) => {
    setCart(prev => prev.filter(p => p.id !== id))
  }

  const heroProduct = products[0]

  return (
    <main className="pt-20">
      <Navbar onCartOpen={() => setCartOpen(true)} />
      
    
      {heroProduct && <HeroSection product={heroProduct} onAdd={handleAdd} />}

      <ProductGrid products={products} onAdd={handleAdd} />

      <CartDrawer
        open={cartOpen}
        items={cart as any}
        onClose={() => setCartOpen(false)}
        onUpdate={handleUpdate}
        onRemove={handleRemove}
      />

      <Footer />
    </main>
  )
}
