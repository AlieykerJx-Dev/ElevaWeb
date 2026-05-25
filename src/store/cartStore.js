import { create } from 'zustand';

function itemKey(productId, size) {
  return `${productId}::${size}`;
}

export const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  addItem: (product, size) => {
    const key = itemKey(product.id, size);
    const { items } = get();
    if (items.some((i) => i.key === key)) return false;

    set({
      items: [
        ...items,
        {
          key,
          productId: product.id,
          name: product.name,
          codigo: product.codigo,
          size,
          price: Number(product.sale_price) || 0,
          imageUrl: product.imageUrl ?? null,
        },
      ],
    });
    return true;
  },

  removeItem: (key) => {
    set({ items: get().items.filter((i) => i.key !== key) });
  },

  clearCart: () => set({ items: [] }),
}));
