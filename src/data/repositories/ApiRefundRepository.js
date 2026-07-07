import { IRefundRepository } from './IRefundRepository.js';

/**
 * PATRÓN ADAPTER
 * ----------------
 * Adapta la comunicación HTTP (fetch a un backend REST real) al mismo
 * contrato `IRefundRepository` que usa el resto del sistema.
 *
 * Para activarla en producción, en `src/context/RefundContext.jsx`
 * basta con cambiar:
 *   new LocalRefundRepository()  →  new ApiRefundRepository('https://api.tuempresa.com')
 * Ningún otro archivo necesita cambiar (Open/Closed Principle).
 */
export class ApiRefundRepository extends IRefundRepository {
  constructor(baseUrl) {
    super();
    this.baseUrl = baseUrl;
  }

  async getAll() {
    const res = await fetch(`${this.baseUrl}/refunds`);
    if (!res.ok) throw new Error('Error al obtener las solicitudes');
    return res.json();
  }

  async getById(id) {
    const res = await fetch(`${this.baseUrl}/refunds/${id}`);
    if (!res.ok) throw new Error('Error al obtener la solicitud');
    return res.json();
  }

  async save(request) {
    const res = await fetch(`${this.baseUrl}/refunds`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (!res.ok) throw new Error('Error al crear la solicitud');
    return res.json();
  }

  async update(id, changes) {
    const res = await fetch(`${this.baseUrl}/refunds/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes),
    });
    if (!res.ok) throw new Error('Error al actualizar la solicitud');
    return res.json();
  }
}
