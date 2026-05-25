/** Lógica de visualización en frontend — sin filtros en la query Supabase */

export function getSizeStock(sizeEntry) {
  return Math.max(0, Number(sizeEntry?.stock) || 0);
}

export function getTotalStock(product) {
  return (product?.sizes ?? []).reduce((sum, s) => sum + getSizeStock(s), 0);
}

export function canAddSize(product, size) {
  const entry = (product?.sizes ?? []).find((s) => s.size === size);
  return entry ? getSizeStock(entry) > 0 : false;
}

export function hasAnyStock(product) {
  return getTotalStock(product) > 0;
}
