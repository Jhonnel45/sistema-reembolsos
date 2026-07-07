import { useState } from 'react';
import { Spinner, Alert } from 'react-bootstrap';
import RefundCard from './RefundCard.jsx';
import ConfirmDialog from '../common/ConfirmDialog.jsx';
import RefundDetailModal from '../RefundDetail/RefundDetailModal.jsx';

export default function RefundList({ requests, loading, error, onCancel }) {
  const [detailRequest, setDetailRequest] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" style={{ color: '#1F6F5C' }} />
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">No pudimos cargar tus solicitudes: {error}</Alert>;
  }

  if (requests.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <div style={{ fontSize: 40 }}>📭</div>
        <p className="mb-0">Todavía no tienes solicitudes de reembolso o devolución.</p>
        <small>Cuando envíes una, aparecerá aquí con su estado en tiempo real.</small>
      </div>
    );
  }

  return (
    <>
      {requests.map((r) => (
        <RefundCard
          key={r.id}
          request={r}
          onOpenDetail={setDetailRequest}
          onCancel={setCancelTarget}
        />
      ))}

      <RefundDetailModal
        request={detailRequest}
        onClose={() => setDetailRequest(null)}
      />

      <ConfirmDialog
        show={!!cancelTarget}
        title="Cancelar solicitud"
        body={`¿Seguro que deseas cancelar la solicitud ${cancelTarget?.id}? Esta acción no se puede deshacer.`}
        confirmLabel="Sí, cancelar"
        onCancel={() => setCancelTarget(null)}
        onConfirm={async () => {
          await onCancel(cancelTarget.id);
          setCancelTarget(null);
        }}
      />
    </>
  );
}
