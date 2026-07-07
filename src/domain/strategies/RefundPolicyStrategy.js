/**
 * PATRÓN STRATEGY
 * ----------------
 * Cada motivo de devolución tiene una forma distinta de calcular el reembolso.
 * En vez de un gran if/else en el servicio (que violaría OCP: cada motivo nuevo
 * obligaría a modificar el servicio), cada política implementa la misma
 * interfaz `calculate(request)` y es intercambiable (LSP).
 *
 * Para agregar una política nueva (ej. "producto en promoción") solo se crea
 * una clase más y se registra en la Factory. RefundService no cambia.
 */

/** Interfaz común (contrato) que toda política debe cumplir. */
export class RefundPolicyStrategy {
  /**
   * @param {import('../entities/RefundRequest').RefundRequest} request
   * @returns {{ amount: number, method: string, autoApprove: boolean }}
   */
  calculate(request) {
    throw new Error('calculate() debe ser implementado por la subclase');
  }
}

const total = (request) => request.unitPrice * request.quantity;

/** Producto defectuoso o incorrecto: reembolso completo al medio de pago original, aprobación automática. */
export class FullRefundPolicy extends RefundPolicyStrategy {
  calculate(request) {
    return {
      amount: Number(total(request).toFixed(2)),
      method: 'MEDIO_DE_PAGO_ORIGINAL',
      autoApprove: true,
    };
  }
}

/** Entrega tardía: reembolso completo pero requiere revisión manual. */
export class LateDeliveryPolicy extends RefundPolicyStrategy {
  calculate(request) {
    return {
      amount: Number(total(request).toFixed(2)),
      method: 'MEDIO_DE_PAGO_ORIGINAL',
      autoApprove: false,
    };
  }
}

/** Arrepentimiento de compra: se retiene un 10% (costo logístico) y se paga como crédito de tienda. */
export class StoreCreditPolicy extends RefundPolicyStrategy {
  static RETENTION_RATE = 0.1;

  calculate(request) {
    const amount = total(request) * (1 - StoreCreditPolicy.RETENTION_RATE);
    return {
      amount: Number(amount.toFixed(2)),
      method: 'CREDITO_TIENDA',
      autoApprove: false,
    };
  }
}

/** No era lo esperado: reembolso parcial (80%) al medio de pago original, requiere revisión. */
export class PartialRefundPolicy extends RefundPolicyStrategy {
  static RATE = 0.8;

  calculate(request) {
    const amount = total(request) * PartialRefundPolicy.RATE;
    return {
      amount: Number(amount.toFixed(2)),
      method: 'MEDIO_DE_PAGO_ORIGINAL',
      autoApprove: false,
    };
  }
}
