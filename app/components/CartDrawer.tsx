'use client'
import { motion } from 'framer-motion'
import { Button } from '@heroui/react'
import { X, Plus, Minus, Trash } from 'lucide-react'

interface CartItem {
  id: number;
  title: string;
  price: number;
  images: string[];
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdate: (id: number, qty: number) => void;
  onRemove: (id: number) => void;
}

export default function CartDrawer({ open, items, onClose, onUpdate, onRemove }: CartDrawerProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <motion.aside
      initial={{ x: '100%' }}
      animate={{ x: open ? 0 : '100%' }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      className="fixed right-0 top-0 h-full w-full md:w-[400px] bg-gray-900 z-50 shadow-2xl p-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Your Cart</h2>
        <button onClick={onClose} className="text-gray-300"><X /></button>
      </div>

      <div className="mt-6 space-y-4 overflow-auto max-h-[65vh]">
        {items.length === 0 && <p className="text-slate-400">Your cart is empty.</p>}
        {items.map(item => (
          <div key={item.id} className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
            <div>
              <h4 className="text-white">{item.title}</h4>
              <p className="text-slate-400 text-sm">${item.price} × {item.qty}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onUpdate(item.id, Math.max(item.qty - 1, 0))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="text-white">{item.qty}</span>
              <button
                onClick={() => onUpdate(item.id, item.qty + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
              <button
                onClick={() => onRemove(item.id)}
                className="text-red-400"
                aria-label="Remove item"
              >
                <Trash size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-white/5 pt-4 flex justify-between text-white">
        <span>Total:</span>
        <strong>${total.toFixed(2)}</strong>
      </div>

      <div className="mt-4">
        <Button color="primary" className="w-full">Checkout</Button>
      </div>
    </motion.aside>
  )
}
