'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "../context/AuthContext" 
import { Button, Input } from "@heroui/react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()
  const { login } = useAuth()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const success = login(email, password)
    if (success) {
      router.push("/")
    } else {
      setError("Invalid credentials. Try user@example.com / password")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-sm"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        <Input
          fullWidth
          type="email"
          label="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="mb-4"
        />
        <Input
          fullWidth
          type="password"
          label="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="mb-4"
        />
        {error && <p className="text-red-400 mb-3 text-sm">{error}</p>}
        <Button color="primary" type="submit" fullWidth>
          Login
        </Button>
      </form>
    </div>
  )
}
