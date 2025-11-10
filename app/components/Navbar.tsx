'use client'
import { Button } from "@heroui/react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ShoppingCart, Menu, X, Search } from "lucide-react"
import { useState } from "react"

interface NavbarProps {
  onCartOpen: () => void
}

export default function Navbar({ onCartOpen }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Searching for: ${searchTerm}`) 
  }

  return (
    <motion.nav
      whileHover={{ scale: 1.01 }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 bg-gray-900/90 backdrop-blur-md shadow-md py-4 px-6 flex justify-between items-center"
    >
      <Link href="/" className="text-2xl font-bold text-white">HeroUI Shop</Link>

      <div className="hidden md:flex space-x-6 items-center text-gray-300">
        <Link href="/" className="hover:text-white">Home</Link>
        <Link href="#products" className="hover:text-white">Products</Link>
        <Link href="#contact" className="hover:text-white">Contact</Link>

       
        <form onSubmit={handleSearch} className="flex items-center bg-gray-600 rounded-md overflow-hidden">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="px-3 py-1 bg-gray-800 text-white focus:outline-none"
          />
          <button type="submit" className="px-3">
            <Search className="text-white" size={18} />
          </button>
        </form>
      </div>

      <div className="flex items-center gap-3">
        <Button color="primary" size="sm" className="text-amber-50" onClick={onCartOpen}>
          <ShoppingCart size={18} className="mr-1" /> Cart
        </Button>

        <Link href="/login">
          <Button color="secondary" size="sm" className="text-amber-50">
            Login
          </Button>
        </Link>
      </div>

      <button
        className="md:hidden text-white ml-3"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      {open && (
        <div className="absolute top-full left-0 w-full bg-gray-900 text-white flex flex-col items-center py-4 md:hidden space-y-3">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="#products" onClick={() => setOpen(false)}>Products</Link>
          <Link href="#contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
        </div>
      )}
    </motion.nav>
  )
}




















// 'use client'
// import { Button } from "@heroui/react"
// import Link from "next/link"
// import { motion } from "framer-motion"
// import { ShoppingCart, Menu, X, Search, LogOut } from "lucide-react"
// import { useState } from "react"
// import { useAuth } from '../context/AuthContext'

// interface NavbarProps {
//   onCartOpen: () => void
// }

// export default function Navbar({ onCartOpen }: NavbarProps) {
//   const [open, setOpen] = useState(false)
//   const [searchTerm, setSearchTerm] = useState('')
//   const { user, logout } = useAuth()

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault()
//     alert(`Searching for: ${searchTerm}`) 
//   }

//   return (
//     <motion.nav
//       whileHover={{ scale: 1.01 }}
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="fixed top-0 left-0 w-full z-50 bg-gray-900/90 backdrop-blur-md shadow-md py-4 px-6 flex justify-between items-center"
//     >
//       <Link href="/" className="text-2xl font-bold text-white">HeroUI Shop</Link>

//       <div className="hidden md:flex space-x-6 items-center text-gray-300">
//         <Link href="/" className="hover:text-white">Home</Link>
//         <Link href="#products" className="hover:text-white">Products</Link>
//         <Link href="#contact" className="hover:text-white">Contact</Link>

     
//         <form onSubmit={handleSearch} className="flex items-center bg-gray-800 rounded-md overflow-hidden">
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={e => setSearchTerm(e.target.value)}
//             placeholder="Search products..."
//             className="px-3 py-1 bg-gray-800 text-white focus:outline-none"
//           />
//           <button type="submit" className="px-3">
//             <Search className="text-white" size={18} />
//           </button>
//         </form>
//       </div>

//       <div className="flex items-center gap-3">
//         <Button color="primary" size="sm" className="text-amber-50" onClick={onCartOpen}>
//           <ShoppingCart size={18} className="mr-1" /> Cart
//         </Button>

//         {user ? (
//           <Button color="secondary" size="sm" className="text-amber-50 flex items-center gap-1" onClick={logout}>
//             <LogOut size={16} /> Logout
//           </Button>
//         ) : (
//           <Link href="/login">
//             <Button color="secondary" size="sm" className="text-amber-50">
//               Login
//             </Button>
//           </Link>
//         )}
//       </div>

//       <button
//         className="md:hidden text-white ml-3"
//         onClick={() => setOpen(!open)}
//       >
//         {open ? <X /> : <Menu />}
//       </button>

//       {open && (
//         <div className="absolute top-full left-0 w-full bg-gray-900 text-white flex flex-col items-center py-4 md:hidden space-y-3">
//           <Link href="/" onClick={() => setOpen(false)}>Home</Link>
//           <Link href="#products" onClick={() => setOpen(false)}>Products</Link>
//           <Link href="#contact" onClick={() => setOpen(false)}>Contact</Link>
//           {user ? (
//             <button onClick={() => { logout(); setOpen(false); }} className="text-white">Logout</button>
//           ) : (
//             <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
//           )}
//         </div>
//       )}
//     </motion.nav>
//   )
// }