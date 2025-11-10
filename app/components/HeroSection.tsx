// 'use client'

// import { Button } from "@heroui/react"
// import { motion } from "framer-motion"
// import Link from "next/link"

// interface Product {
//   id: number;
//   title: string;
//   price: number;
//   images: string[];
// }

// export default function HeroSection({ product }: { product?: Product }) {
//   return (
//     <section className="pt-24 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
//       <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        
        
//         <div>
//           <motion.h1
//             initial={{ x: -20, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             className="text-4xl md:text-5xl font-extrabold leading-tight"
//           >
//             Discover the <span className="text-cyan-400">best products</span> at unbeatable prices.
//           </motion.h1>

//           <p className="mt-6 text-slate-300 max-w-prose">
//             Modern e-commerce experience built with <span className="text-cyan-300 font-semibold">HeroUI</span>, 
//             Tailwind CSS, and Framer Motion. Smooth, fast, and elegant.
//           </p>

//           <div className="mt-8 flex flex-wrap gap-4">
           
//             {product && (
//               <Link href={`/product/${product.id}`}>
//                 <Button
//                   color="primary"
//                   size="md"
//                   className="font-semibold shadow-lg hover:scale-105 transition-transform"
//                 >
//                   Shop Now
//                 </Button>
//               </Link>
//             )}

        
//             <a
//               href="#products"
//               className="inline-flex items-center px-4 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white transition-all"
//             >
//               View Products
//             </a>
//           </div>
//         </div>

//         <motion.div
//           initial={{ scale: 0.95, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           className="w-full max-w-lg mx-auto"
//         >
//           <img
//             src={product?.images?.[0] ?? '/images/hero-product.jpg'}
//             alt={product?.title ?? 'Hero Product'}
//             className="w-full h-96 object-cover rounded-2xl shadow-2xl"
//           />
//         </motion.div>
//       </div>
//     </section>
//   )
// }







'use client'

import { Button } from "@heroui/react"
import { motion } from "framer-motion"
import Link from "next/link"

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
}

interface HeroProps {
  product?: Product
  onAdd?: (product: Product) => void
}

export default function HeroSection({ product, onAdd }: HeroProps) {
  return (
    <section className="pt-24 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <motion.h1
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight"
          >
            Discover the <span className="text-cyan-400">best products</span> at unbeatable prices.
          </motion.h1>

          <p className="mt-6 text-slate-300 max-w-prose">
            Modern e-commerce experience built with HeroUI, Tailwind CSS, and Framer Motion.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            {product && (
              <Link href={`/product/${product.id}`}>
                <Button
                  color="primary"
                  size="md"
                  onClick={() => onAdd && onAdd(product)}
                  className="font-semibold shadow-lg hover:scale-105 transition-transform"
                >
                  Shop Now
                </Button>
              </Link>
            )}

            <a
              href="#products"
              className="inline-flex items-center px-4 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white transition-all"
            >
              View Products
            </a>
          </div>
        </div>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg mx-auto"
        >
          <img
            src={product?.images?.[0] ?? '/images/hero-product.jpg'}
            alt={product?.title ?? 'Hero Product'}
            className="w-full h-96 object-cover rounded-2xl shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  )
}
