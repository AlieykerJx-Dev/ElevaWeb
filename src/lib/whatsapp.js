const WHATSAPP_NUMBER = '584242994764';

/** 7:00–12:59 | 13:00–17:59 | resto → Noches */
export function getSaludoLinea() {
  const h = new Date().getHours();
  if (h >= 7 && h < 13) return 'Hola, Buenos Días.';
  if (h >= 13 && h < 18) return 'Hola, Buenas Tardes.';
  return 'Hola, Buenas Noches.';
}

/**
 * Mensaje con saltos de línea reales (\n) para encodeURIComponent.
 */
export function buildOrderWhatsAppUrl(cartItems, total, customerName = '') {
  const nameLine = String(customerName).trim() || '';
  const itemLines = cartItems.map(
    (item) => `- ${item.name} | Cod: ${item.codigo} | Talla: ${item.size}`,
  );

  const parts = [
    getSaludoLinea(),
    `Mi Nombre Es: ${nameLine}`,
    'Me gustaría pedir:',
    '',
    ...itemLines,
    '',
    `Total: $${Number(total).toFixed(2)}`,
  ];

  const text = parts.join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
