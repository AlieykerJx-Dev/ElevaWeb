export function formatCurrency(amount) {
  const n = Number(amount);
  const value = Number.isFinite(n) ? n.toFixed(2) : '0.00';
  return `$${value}`;
}
