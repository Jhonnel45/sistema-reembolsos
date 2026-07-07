import { RefundRequest, REFUND_STATUS } from '../domain/entities/RefundRequest.js';
import { RefundPolicyFactory } from '../domain/strategies/RefundPolicyFactory.js';
import { validateRefundRequestInput } from '../utils/validators.js';

/**
 * PATRÓN FACADE + PRINCIPIO DE INVERSIÓN DE DEPENDENCIAS (DIP)
 * -------------------------------------------------------------
 * RefundService es la única puerta de entrada a la lógica de negocio
 * del reembolso: valida, calcula el monto (vía Strategy/Factory),
 * persiste (vía Repository) y notifica (vía Observer) — el componente
 * de UI solo llama a `service.createRefundRequest(...)` y no necesita
 * saber nada de cómo se calcula o dónde se guarda.
 *
 * NOTA DIP: el repositorio y el notifier se RECIBEN POR PARÁMETRO
 * (inyección de dependencias) en vez de ser importados directamente.
 * Esto es lo que permite testear el servicio con un repositorio falso,
 * o cambiar de LocalRefundRepository a ApiRefundRepository sin tocar
 * esta clase.
 */
export class RefundService {
  /**
   * @param {import('../data/repositories/IRefundRepository').IRefundRepository} repository
   * @param {import('./NotificationService').NotificationService} notifier
   */
  constructor(repository, notifier) {
    this.repository = repository;
    this.notifier = notifier;
  }

  async listMyRequests() {
    return this.repository.getAll();
  }

  /**
   * @param {object} input Datos capturados en el formulario del cliente.
   */
  async createRefundRequest(input) {
    const errors = validateRefundRequestInput(input);
    if (Object.keys(errors).length > 0) {
      const err = new Error('Datos de la solicitud inválidos');
      err.fieldErrors = errors;
      throw err;
    }

    const draft = new RefundRequest({
      orderId: input.orderId,
      orderItem: input.orderItem,
      reason: input.reason,
      comment: input.comment,
      evidenceFiles: input.evidenceFiles ?? [],
      quantity: input.quantity,
      unitPrice: input.unitPrice,
    });

    // Strategy + Factory: cada motivo calcula el reembolso a su manera.
    const policy = RefundPolicyFactory.getPolicy(input.reason);
    const { amount, method, autoApprove } = policy.calculate(draft);

    draft.refundAmount = amount;
    draft.refundMethod = method;

    if (autoApprove) {
      draft.withStatus(REFUND_STATUS.APPROVED, 'Aprobado automáticamente según política de la tienda');
    } else {
      draft.withStatus(REFUND_STATUS.IN_REVIEW, 'En revisión por el equipo de atención al cliente');
    }

    const saved = await this.repository.save(draft);
    this.notifier?.success(`Tu solicitud ${saved.id} fue enviada correctamente.`);
    return saved;
  }

  async cancelRequest(id) {
    const request = await this.repository.getById(id);
    if (!request) throw new Error('Solicitud no encontrada');
    if (!request.isCancellable()) {
      throw new Error('Esta solicitud ya no se puede cancelar en su estado actual');
    }
    const updated = await this.repository.update(id, {
      status: REFUND_STATUS.CANCELLED,
      history: [
        ...request.history,
        { status: REFUND_STATUS.CANCELLED, date: new Date().toISOString(), note: 'Cancelada por el cliente' },
      ],
    });
    this.notifier?.success(`Solicitud ${id} cancelada.`);
    return updated;
  }
}
