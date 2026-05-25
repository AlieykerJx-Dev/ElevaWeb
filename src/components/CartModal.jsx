import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import { formatCurrency } from '../lib/formatCurrency';
import { buildOrderWhatsAppUrl } from '../lib/whatsapp';

export default function CartModal({
  open,
  onClose,
  items,
  total,
  onRemove,
  onOrderComplete,
}) {
  const [customerName, setCustomerName] = useState('');

  const handleConfirm = () => {
    if (!items.length) return;
    const url = buildOrderWhatsAppUrl(items, total, customerName);
    onOrderComplete();
    setCustomerName('');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
            aria-label="Cerrar carrito"
            onClick={onClose}
          />

          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="fixed bottom-0 left-0 right-0 z-50 flex max-h-[90dvh] flex-col rounded-t-2xl border border-zinc-800 bg-zinc-950 shadow-2xl sm:left-auto sm:right-4 sm:bottom-4 sm:max-h-[85dvh] sm:w-full sm:max-w-md sm:rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-zinc-400" />
                <h2 id="cart-title" className="text-lg font-semibold text-white">
                  Tu pedido
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="flex-1 overflow-y-auto px-4 py-2">
              {items.length === 0 ? (
                <li className="py-14 text-center text-sm text-zinc-500">
                  Selecciona talla y pulsa Añadir en el catálogo.
                </li>
              ) : (
                items.map((item) => (
                  <li
                    key={item.key}
                    className="flex gap-3 border-b border-zinc-800/70 py-3 last:border-0"
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt=""
                        className="h-14 w-14 shrink-0 rounded-lg object-cover bg-zinc-900"
                      />
                    ) : (
                      <div className="h-14 w-14 shrink-0 rounded-lg bg-zinc-900" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-zinc-100">
                        {item.name}
                      </p>
                      <p className="text-xs text-zinc-500">
                        Cod: {item.codigo} · Talla {item.size}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {formatCurrency(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.key)}
                      className="self-start rounded-lg p-2 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))
              )}
            </ul>

            <div className="border-t border-zinc-800 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <label className="mb-3 block">
                <span className="mb-1.5 block text-xs font-medium text-zinc-400">
                  Mi Nombre Es:
                </span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Escribe tu nombre"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                  autoComplete="name"
                />
              </label>

              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-zinc-400">Total</span>
                <span className="text-xl font-bold text-white">
                  {formatCurrency(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                disabled={!items.length}
                className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Confirmar pedido por WhatsApp
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
