import { useEffect, useState, useCallback } from 'react';
import { notificationService } from '../services/NotificationService.js';

/** Se suscribe (Observer) al servicio de notificaciones y mantiene la cola de toasts. */
export function useNotifications() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const unsubscribe = notificationService.subscribe((event) => {
      setToasts((prev) => [...prev, event]);
    });
    return unsubscribe;
  }, []);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, dismiss };
}
