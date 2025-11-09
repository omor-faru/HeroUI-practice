"use client"

import { Button } from "@heroui/react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Navbar() {
  return (
    <motion.nav
      whileHover={{ scale: 1.05 }}   // hover করলে হালকা zoom effect
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full flex justify-between items-center py-4 px-8 bg-gray-900 fixed top-0 left-0 z-50 shadow-md"
    >
      <div className="text-2xl font-bold text-white">
        <Link href="/">HeroUI</Link>
      </div>

      <div className="hidden md:flex space-x-6 text-gray-300">
        <Link href="/" className="hover:text-white">Home</Link>
        <Link href="#features" className="hover:text-white">Features</Link>
        <Link href="#pricing" className="hover:text-white">Pricing</Link>
        <Link href="#contact" className="hover:text-white">Contact</Link>
      </div>

      <div className="ml-4">
        <Button color="primary" size="sm">Login</Button>
      </div>
    </motion.nav>
  )
}
