import { useMemo } from 'react';
import { useCartStore } from '../store/cartStore';

/**
 * Hook de carrito — capa de lectura sobre Zustand.
 */
export function useCart() {
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isOpen);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const openCart = useCartStore((s) => s.openCart);
  const closeCart = useCartStore((s) => s.closeCart);

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.price, 0),
    [items],
  );

  const count = items.length;

  return {
    items,
    total,
    count,
    isOpen,
    addItem,
    removeItem,
    clearCart,
    openCart,
    closeCart,
  };
}
