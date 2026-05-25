import { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { formatCurrency } from '../lib/formatCurrency';
import { canAddSize, hasAnyStock } from '../lib/stockUtils';
import SizeBadges from './SizeBadges';

export default function ProductCard({ product, onImageClick, onAdd }) {
  const sizes = product.sizes ?? [];
  const defaultSize = useMemo(() => {
    const withStock = sizes.find((s) => (Number(s.stock) || 0) > 0);
    return withStock?.size ?? sizes[0]?.size ?? '';
  }, [sizes]);

  const [selectedSize, setSelectedSize] = useState(defaultSize);

  useEffect(() => {
    setSelectedSize(defaultSize);
  }, [product.id, defaultSize]);

  const canAdd = selectedSize && canAddSize(product, selectedSize);
  const productHasStock = hasAnyStock(product);

  const handleAdd = () => {
    if (!canAdd) return;
    onAdd(product, selectedSize);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/50 transition-all duration-300 hover:border-zinc-600/80 hover:shadow-xl hover:shadow-black/40">
      <button
        type="button"
        onClick={() => onImageClick(product)}
        className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-900"
        aria-label={`Ver detalle de ${product.name}`}
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-600">
            Sin imagen
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </button>

      <div className="flex flex-1 flex-col gap-3 p-3.5 sm:p-4">
        <div>
          <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-50">
            {product.name}
          </h2>
          <p className="mt-1.5 text-lg font-bold tracking-tight text-white">
            {formatCurrency(product.sale_price)}
          </p>
          {!productHasStock && (
            <span className="mt-1 inline-block text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              Agotado
            </span>
          )}
        </div>

        <SizeBadges
          sizes={sizes}
          selectedSize={selectedSize}
          onSelect={setSelectedSize}
        />

        <button
          type="button"
          onClick={handleAdd}
          disabled={!canAdd}
          className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-xl border border-transparent bg-white py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:border-zinc-800 disabled:bg-zinc-900 disabled:text-zinc-600"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          Añadir
        </button>
      </div>
    </article>
  );
}
