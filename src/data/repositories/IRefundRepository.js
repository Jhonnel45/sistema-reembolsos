/**
 * PATRÓN REPOSITORY + PRINCIPIO DE INVERSIÓN DE DEPENDENCIAS (DIP)
 * -------------------------------------------------------------
 * Este es el CONTRATO que cualquier fuente de datos debe cumplir.
 * `RefundService` (capa de negocio) depende de ESTA ABSTRACCIÓN,
 * nunca de una implementación concreta (ni LocalStorage ni una API real).
 *
 * Gracias a esto:
 *  - Hoy usamos `LocalRefundRepository` (memoria/localStorage) para la demo.
 *  - Mañana se puede reemplazar por `ApiRefundRepository` (fetch a un backend
 *    real) SIN TOCAR ni el servicio, ni los hooks, ni los componentes.
 *  - Cualquier implementación es sustituible por otra (Principio de
 *    Sustitución de Liskov) porque ambas cumplen el mismo contrato.
 */
export class IRefundRepository {
  /** @returns {Promise<import('../../domain/entities/RefundRequest').RefundRequest[]>} */
  async getAll() {
    throw new Error('getAll() no implementado');
  }

  /** @param {string} id */
  async getById(id) {
    throw new Error('getById() no implementado');
  }

  /** @param {import('../../domain/entities/RefundRequest').RefundRequest} request */
  async save(request) {
    throw new Error('save() no implementado');
  }

  /** @param {string} id @param {object} changes */
  async update(id, changes) {
    throw new Error('update() no implementado');
  }
}
