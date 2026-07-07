/**
 * Entidad de dominio: Solicitud de Reembolso/Devolución.
 * No depende de React, de Bootstrap ni de ninguna infraestructura.
 * (Principio de Responsabilidad Única: solo modela el concepto de negocio).
 */

export const REFUND_STATUS = Object.freeze({
  PENDING: 'PENDIENTE',
  IN_REVIEW: 'EN_REVISION',
  APPROVED: 'APROBADO',
  REJECTED: 'RECHAZADO',
  REFUNDED: 'REEMBOLSADO',
  CANCELLED: 'CANCELADO',
});

export const REFUND_REASON = Object.freeze({
  DEFECTIVE: 'PRODUCTO_DEFECTUOSO',
  NOT_AS_DESCRIBED: 'NO_ES_LO_ESPERADO',
  WRONG_ITEM: 'PRODUCTO_INCORRECTO',
  CHANGED_MIND: 'ARREPENTIMIENTO_COMPRA',
  LATE_DELIVERY: 'ENTREGA_TARDIA',
});

export const REFUND_METHOD = Object.freeze({
  ORIGINAL_PAYMENT: 'MEDIO_DE_PAGO_ORIGINAL',
  STORE_CREDIT: 'CREDITO_TIENDA',
});

let idCounter = 1000;

export class RefundRequest {
  constructor({
    id,
    orderId,
    orderItem,
    reason,
    comment,
    evidenceFiles = [],
    quantity = 1,
    unitPrice,
    status = REFUND_STATUS.PENDING,
    refundMethod = REFUND_METHOD.ORIGINAL_PAYMENT,
    refundAmount = 0,
    createdAt = new Date().toISOString(),
    history = [],
  }) {
    this.id = id ?? `REM-${idCounter++}`;
    this.orderId = orderId;
    this.orderItem = orderItem;
    this.reason = reason;
    this.comment = comment;
    this.evidenceFiles = evidenceFiles;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.status = status;
    this.refundMethod = refundMethod;
    this.refundAmount = refundAmount;
    this.createdAt = createdAt;
    this.history = history.length
      ? history
      : [{ status, date: createdAt, note: 'Solicitud creada por el cliente' }];
  }

  isCancellable() {
    return this.status === REFUND_STATUS.PENDING || this.status === REFUND_STATUS.IN_REVIEW;
  }

  withStatus(newStatus, note) {
    this.status = newStatus;
    this.history = [
      ...this.history,
      { status: newStatus, date: new Date().toISOString(), note },
    ];
    return this;
  }
}
