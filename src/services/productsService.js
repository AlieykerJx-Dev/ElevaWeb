import { supabase } from './supabaseClient';
import { normalizeProduct, normalizeSizeEntry } from '../lib/normalizeEntities';

const BUCKET = 'products';
export const PRODUCTS_TABLE = 'eleva_products';

function parseSizesField(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map(normalizeSizeEntry).filter(Boolean);
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(normalizeSizeEntry).filter(Boolean) : [];
    } catch {
      return [];
    }
  }
  if (typeof raw === 'object') {
    return Object.entries(raw)
      .map(([size, stock]) => normalizeSizeEntry({ size, stock }))
      .filter(Boolean);
  }
  return [];
}

/** Mapea fila de `eleva_products` al modelo de UI (sin filtrar por stock). */
export function mapProductoFromRow(row) {
  if (!row || row.deleted === true) return null;

  if (row.payload && typeof row.payload === 'object') {
    return normalizeProduct({
      ...row.payload,
      id: row.id ?? row.payload.id,
      imagen_url: row.imagen_url ?? row.payload.imagen_url ?? '',
      codigo: row.codigo ?? row.payload.codigo ?? row.id,
      updated_at: row.updated_at || row.payload.updated_at,
    });
  }

  return normalizeProduct({
    id: row.id,
    name: row.name ?? row.nombre ?? '',
    sale_price: row.sale_price ?? row.precio ?? row.precio_venta ?? 0,
    sizes: parseSizesField(row.sizes ?? row.tallas ?? row.stock_tallas),
    imagen_url: row.imagen_url ?? '',
    codigo: row.codigo ?? row.code ?? row.sku ?? row.id,
    updated_at: row.updated_at,
  });
}

export function getProductImagePublicUrl(pathOrUrl) {
  if (!pathOrUrl) return null;
  if (String(pathOrUrl).startsWith('http')) return pathOrUrl;
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(pathOrUrl);
  return data?.publicUrl ?? null;
}

export function resolveProductImageUrl(product) {
  if (!product) return null;
  return product.imagen_url || getProductImagePublicUrl(product.imagen_storage_path);
}

export function enrichProductForUi(product) {
  return {
    ...product,
    imageUrl: resolveProductImageUrl(product),
  };
}
