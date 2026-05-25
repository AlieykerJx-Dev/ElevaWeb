import { hasAnyStock } from './stockUtils';

/**
 * Productos con stock disponible primero; agotados (stock total 0) al final.
 * Dentro de cada grupo, orden alfabético por nombre.
 */
export function sortProductsByStock(products) {
  return [...products].sort((a, b) => {
    const aHasStock = hasAnyStock(a);
    const bHasStock = hasAnyStock(b);

    if (aHasStock !== bHasStock) {
      return aHasStock ? -1 : 1;
    }

    return String(a.name ?? '').localeCompare(String(b.name ?? ''), 'es', {
      sensitivity: 'base',
    });
  });
}
