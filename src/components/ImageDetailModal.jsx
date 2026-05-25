import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function ImageDetailModal({ product, onClose }) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`Detalle: ${product.name}`}
      >
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-zinc-800/90 p-2.5 text-zinc-200 hover:bg-zinc-700"
          aria-label="Cerrar"
        >
          <X className="h-6 w-6" />
        </motion.button>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 8 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="relative max-h-[90dvh] max-w-full"
          onClick={(e) => e.stopPropagation()}
        >
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="max-h-[88dvh] max-w-[min(100vw-2rem,720px)] rounded-lg object-contain shadow-2xl"
            />
          ) : (
            <p className="rounded-lg bg-zinc-900 px-8 py-12 text-zinc-400">Sin imagen</p>
          )}
          <p className="mt-3 text-center text-sm text-zinc-400">{product.name}</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
