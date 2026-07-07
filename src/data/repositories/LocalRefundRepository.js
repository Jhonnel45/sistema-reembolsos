import { IRefundRepository } from './IRefundRepository.js';
import { RefundRequest } from '../../domain/entities/RefundRequest.js';

const STORAGE_KEY = 'refund_system_requests_v1';

/**
 * Implementación concreta usando localStorage del navegador.
 * Simula persistencia real para que el cliente vea sus solicitudes
 * al recargar la página, sin necesitar un backend todavía.
 *
 * Cumple exactamente el mismo contrato que IRefundRepository (LSP):
 * se puede sustituir por ApiRefundRepository sin romper nada.
 */
export class LocalRefundRepository extends IRefundRepository {
  #read() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return parsed.map((r) => new RefundRequest(r));
    } catch {
      return [];
    }
  }

  #write(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  async getAll() {
    return this.#read().sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  async getById(id) {
    return this.#read().find((r) => r.id === id) ?? null;
  }

  async save(request) {
    const list = this.#read();
    list.push(request);
    this.#write(list);
    return request;
  }

  async update(id, changes) {
    const list = this.#read();
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error(`Solicitud ${id} no encontrada`);
    const updated = Object.assign(list[idx], changes);
    list[idx] = updated;
    this.#write(list);
    return updated;
  }
}
