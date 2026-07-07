import { useCallback, useEffect, useState } from 'react';
import { useRefundContext } from '../context/RefundContext.jsx';

/**
 * PRINCIPIO DE SEGREGACIÓN DE INTERFACES (ISP)
 * -------------------------------------------------------------
 * Este hook expone SOLO lo que un componente de reembolsos necesita:
 * la lista, estado de carga, crear y cancelar. No expone detalles
 * internos del servicio ni del repositorio. Un componente que solo
 * necesita "cancelar" no se ve forzado a conocer todo lo demás.
 */
export function useRefunds() {
  const { service } = useRefundContext();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const data = await service.listMyRequests();
      setRequests(data);
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [service]);

  useEffect(() => {
    reload();
  }, [reload]);

  const createRequest = useCallback(
    async (input) => {
      const created = await service.createRefundRequest(input);
      await reload();
      return created;
    },
    [service, reload]
  );

  const cancelRequest = useCallback(
    async (id) => {
      await service.cancelRequest(id);
      await reload();
    },
    [service, reload]
  );

  return { requests, loading, error, createRequest, cancelRequest, reload };
}
