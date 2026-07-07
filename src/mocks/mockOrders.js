/**
 * Datos simulados de "mis pedidos" (en un sistema real vendrían de la API
 * de órdenes). Solo se muestran pedidos ya entregados, que es cuando
 * un cliente puede solicitar reembolso o devolución.
 */
export const mockOrders = [
  {
    id: 'PED-4821',
    date: '2026-06-20',
    deliveredAt: '2026-06-24',
    items: [
      { id: 'ITEM-1', name: 'Audífonos inalámbricos NovaSound X2', price: 249.9, qty: 1, image: '🎧' },
    ],
  },
  {
    id: 'PED-4790',
    date: '2026-06-15',
    deliveredAt: '2026-06-18',
    items: [
      { id: 'ITEM-2', name: 'Zapatillas urbanas TrailFlex 42', price: 189.0, qty: 1, image: '👟' },
      { id: 'ITEM-3', name: 'Medias deportivas (pack x3)', price: 39.9, qty: 2, image: '🧦' },
    ],
  },
  {
    id: 'PED-4705',
    date: '2026-06-02',
    deliveredAt: '2026-06-30',
    items: [
      { id: 'ITEM-4', name: 'Cafetera automática BrewPro 12', price: 459.0, qty: 1, image: '☕' },
    ],
  },
];
