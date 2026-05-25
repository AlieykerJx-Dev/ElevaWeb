import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CartFab({ count, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white text-zinc-900 shadow-lg shadow-black/50 sm:bottom-6 sm:right-6"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      aria-label={`Abrir carrito, ${count} artículos`}
    >
      <ShoppingCart className="h-6 w-6" strokeWidth={2} />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-xs font-bold text-white">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </motion.button>
  );
}
