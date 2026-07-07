import { createContext, useContext, useMemo } from 'react';
import { LocalRefundRepository } from '../data/repositories/LocalRefundRepository.js';
import { RefundService } from '../services/RefundService.js';
import { notificationService } from '../services/NotificationService.js';

/**
 * PUNTO DE COMPOSICIÓN (Composition Root) + DIP
 * -------------------------------------------------------------
 * Aquí, y solo aquí, se decide QUÉ implementación concreta de
 * repositorio se usa. Todo lo demás (RefundService, hooks, componentes)
 * solo conoce la abstracción.
 *
 * Para conectar un backend real, esta es la ÚNICA línea que cambia:
 *   const repository = new ApiRefundRepository('https://api.tuempresa.com');
 */
const RefundContext = createContext(null);

export function RefundProvider({ children }) {
  const service = useMemo(() => {
    const repository = new LocalRefundRepository();
    return new RefundService(repository, notificationService);
  }, []);

  return (
    <RefundContext.Provider value={{ service, notifier: notificationService }}>
      {children}
    </RefundContext.Provider>
  );
}

export function useRefundContext() {
  const ctx = useContext(RefundContext);
  if (!ctx) throw new Error('useRefundContext debe usarse dentro de <RefundProvider>');
  return ctx;
}
