/**
 * PATRÓN OBSERVER (pub/sub)
 * ----------------
 * Cualquier parte del sistema puede "publicar" una notificación sin saber
 * quién la va a mostrar. La UI (ToastContainer) se "suscribe" y reacciona.
 * Esto desacopla la lógica de negocio (services) de la lógica de presentación (UI).
 */
export class NotificationService {
  #subscribers = new Set();

  subscribe(callback) {
    this.#subscribers.add(callback);
    return () => this.#subscribers.delete(callback); // función de desuscripción
  }

  notify({ type = 'info', message }) {
    const event = { id: crypto.randomUUID(), type, message, date: Date.now() };
    this.#subscribers.forEach((cb) => cb(event));
  }

  success(message) {
    this.notify({ type: 'success', message });
  }

  error(message) {
    this.notify({ type: 'danger', message });
  }
}

// Singleton: una única instancia compartida en toda la app.
export const notificationService = new NotificationService();
