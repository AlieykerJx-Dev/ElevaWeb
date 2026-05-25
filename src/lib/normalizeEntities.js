export function normalizeSizeEntry(s) {
  if (s == null) return null;
  const size = String(s.size ?? s.talla ?? '').trim();
  if (!size) return null;
  return {
    size,
    stock: Math.max(0, Number(s.stock) || 0),
  };
}

export function normalizeProduct(p) {
  if (!p || typeof p !== 'object') return null;
  const sizes = Array.isArray(p.sizes)
    ? p.sizes.map(normalizeSizeEntry).filter(Boolean)
    : [];
  return {
    id: p.id != null ? String(p.id) : '',
    name: String(p.name ?? p.nombre ?? '').trim(),
    sale_price: Number(p.sale_price ?? p.precio ?? p.precio_venta) || 0,
    codigo: String(p.codigo ?? p.code ?? p.sku ?? p.id ?? '').trim(),
    imagen_url: p.imagen_url || p.catalog_image_url || '',
    imagen_storage_path: p.imagen_storage_path || p.catalog_image_path || '',
    sizes,
    updated_at: p.updated_at,
  };
}
