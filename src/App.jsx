import { useState } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ImageDetailModal from './components/ImageDetailModal';
import CartFab from './components/CartFab';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import MobileSocialBar from './components/MobileSocialBar';
import { useCart } from './hooks/useCart';

export default function App() {
  const {
    items,
    total,
    count,
    isOpen,
    addItem,
    removeItem,
    clearCart,
    openCart,
    closeCart,
  } = useCart();

  const [detailProduct, setDetailProduct] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 1400);
  };

  const handleAdd = (product, size) => {
    const added = addItem(product, size);
    if (added) showToast('Añadido al carrito');
    else showToast('Ya está en el carrito');
  };

  const handleOrderComplete = () => {
    clearCart();
    closeCart();
  };

  return (
    <div className="flex min-h-dvh flex-col bg-zinc-950 pb-28 md:pb-8">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-5 sm:py-8">
        <ProductList onImageClick={setDetailProduct} onAdd={handleAdd} />
      </main>

      <Footer />
      <MobileSocialBar />

      {toast && (
        <div
          className="pointer-events-none fixed bottom-32 left-1/2 z-40 -translate-x-1/2 rounded-full border border-zinc-700 bg-zinc-900/95 px-4 py-2 text-sm text-zinc-100 shadow-lg md:bottom-24"
          role="status"
        >
          {toast}
        </div>
      )}

      <CartFab count={count} onClick={openCart} />

      <CartModal
        open={isOpen}
        onClose={closeCart}
        items={items}
        total={total}
        onRemove={removeItem}
        onOrderComplete={handleOrderComplete}
      />

      {detailProduct && (
        <ImageDetailModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
        />
      )}
    </div>
  );
}
