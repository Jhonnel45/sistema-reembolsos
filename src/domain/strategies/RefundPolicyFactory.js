/**
 * PATRÓN FACTORY
 * ----------------
 * Encapsula la decisión de "qué política usar" según el motivo elegido
 * por el cliente. El resto del sistema no necesita saber que existen
 * 4 clases de política distintas, solo pide "dame la política para este motivo".
 */
import { REFUND_REASON } from '../entities/RefundRequest.js';
import {
  FullRefundPolicy,
  LateDeliveryPolicy,
  StoreCreditPolicy,
  PartialRefundPolicy,
} from './RefundPolicyStrategy.js';

const policyByReason = {
  [REFUND_REASON.DEFECTIVE]: new FullRefundPolicy(),
  [REFUND_REASON.WRONG_ITEM]: new FullRefundPolicy(),
  [REFUND_REASON.LATE_DELIVERY]: new LateDeliveryPolicy(),
  [REFUND_REASON.CHANGED_MIND]: new StoreCreditPolicy(),
  [REFUND_REASON.NOT_AS_DESCRIBED]: new PartialRefundPolicy(),
};

export class RefundPolicyFactory {
  /** @param {string} reason */
  static getPolicy(reason) {
    const policy = policyByReason[reason];
    if (!policy) {
      throw new Error(`No existe una política de reembolso para el motivo: ${reason}`);
    }
    return policy;
  }
}
