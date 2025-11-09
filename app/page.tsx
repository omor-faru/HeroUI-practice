"use client"
import { motion } from "framer-motion"
import { Button } from "@heroui/react"
import Navbar from "./components/Navbar"


export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-screen text-center px-6 pt-24 bg-[#171d32]">
      
        <motion.div
          // whileHover={{ scale: 1.05 }}
          // whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 "
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 ">
            Welcome to <span className="text-blue-500">HeroUI</span> 
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg md:text-xl text-amber-50 font-semibold mb-8 max-w-2xl"
          >
            Build elegant, fast, and responsive UIs effortlessly with HeroUI and Next.js.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Button color="primary" size="lg" className="text-lg px-8 py-6 text-blue-300">
              Get Started
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </>
  )
}
