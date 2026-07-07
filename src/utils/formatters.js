import { REFUND_STATUS, REFUND_REASON, REFUND_METHOD } from '../domain/entities/RefundRequest.js';

export function formatCurrency(amount) {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(amount ?? 0);
}

export function formatDate(isoString) {
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString));
}

export const STATUS_LABEL = {
  [REFUND_STATUS.PENDING]: 'Pendiente',
  [REFUND_STATUS.IN_REVIEW]: 'En revisión',
  [REFUND_STATUS.APPROVED]: 'Aprobado',
  [REFUND_STATUS.REJECTED]: 'Rechazado',
  [REFUND_STATUS.REFUNDED]: 'Reembolsado',
  [REFUND_STATUS.CANCELLED]: 'Cancelado',
};

export const STATUS_VARIANT = {
  [REFUND_STATUS.PENDING]: 'secondary',
  [REFUND_STATUS.IN_REVIEW]: 'warning',
  [REFUND_STATUS.APPROVED]: 'info',
  [REFUND_STATUS.REJECTED]: 'danger',
  [REFUND_STATUS.REFUNDED]: 'success',
  [REFUND_STATUS.CANCELLED]: 'dark',
};

export const REASON_LABEL = {
  [REFUND_REASON.DEFECTIVE]: 'Producto defectuoso o dañado',
  [REFUND_REASON.NOT_AS_DESCRIBED]: 'No es lo que esperaba',
  [REFUND_REASON.WRONG_ITEM]: 'Recibí un producto incorrecto',
  [REFUND_REASON.CHANGED_MIND]: 'Ya no lo necesito / cambié de opinión',
  [REFUND_REASON.LATE_DELIVERY]: 'La entrega llegó muy tarde',
};

export const METHOD_LABEL = {
  [REFUND_METHOD.ORIGINAL_PAYMENT]: 'Medio de pago original',
  [REFUND_METHOD.STORE_CREDIT]: 'Crédito de tienda',
};
