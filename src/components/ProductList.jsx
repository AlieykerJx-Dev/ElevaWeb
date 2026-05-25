import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import {
  enrichProductForUi,
  mapProductoFromRow,
} from '../services/productsService';
import { sortProductsByStock } from '../lib/sortProducts';
import ProductCard from './ProductCard';

const TABLE = 'eleva_products';

function LoadingView() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24" role="status">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-700 border-t-white" />
      <p className="text-sm text-zinc-500">Cargando catálogo…</p>
    </div>
  );
}

function ErrorView({ message, onRetry }) {
  return (
    <div className="rounded-xl border border-red-900/40 bg-red-950/25 px-4 py-10 text-center">
      <p className="text-sm text-red-300">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}

export default function ProductList({ onImageClick, onAdd }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  const loadProducts = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setError(
        'Supabase no configurado. Define VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.',
      );
      setData([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data: rows, error: queryError } = await supabase
        .from(TABLE)
        .select('*');

      if (queryError) {
        throw new Error(queryError.message);
      }

      const products = sortProductsByStock(
        (rows ?? [])
          .map(mapProductoFromRow)
          .filter(Boolean)
          .map(enrichProductForUi),
      );

      setData(products);
    } catch (err) {
      setError(err?.message ?? 'No se pudieron cargar los productos.');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      await loadProducts();
      if (cancelled) return;
    })();

    const channel = isSupabaseConfigured
      ? supabase
          .channel('catalog-v16-eleva-products')
          .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: TABLE },
            () => {
              if (!cancelled) loadProducts();
            },
          )
          .subscribe()
      : null;

    return () => {
      cancelled = true;
      if (channel) supabase.removeChannel(channel);
    };
  }, [loadProducts]);

  if (loading) {
    return <LoadingView />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={loadProducts} />;
  }

  if (data.length === 0) {
    return (
      <p className="py-20 text-center text-sm text-zinc-500">
        No hay registros en la tabla {TABLE}.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {data.map((product, index) => (
        <ProductCard
          key={product.id || `product-${index}`}
          product={product}
          onImageClick={onImageClick}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}
