import { Modal, Row, Col, Badge, Stack } from 'react-bootstrap';
import StatusBadge from '../RefundList/StatusBadge.jsx';
import RefundTimeline from './RefundTimeline.jsx';
import { formatCurrency, formatDate, REASON_LABEL, METHOD_LABEL } from '../../utils/formatters.js';

export default function RefundDetailModal({ request, onClose }) {
  if (!request) return null;

  return (
    <Modal show={!!request} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title as="h5" className="d-flex align-items-center gap-2">
          {request.id} <StatusBadge status={request.status} />
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="mb-4 g-3">
          <Col md={6}>
            <div className="text-muted small">Producto</div>
            <div className="fw-semibold">{request.orderItem}</div>
            <div className="text-muted small mt-2">Pedido</div>
            <div>{request.orderId}</div>
          </Col>
          <Col md={6}>
            <div className="text-muted small">Motivo</div>
            <div>{REASON_LABEL[request.reason]}</div>
            <div className="text-muted small mt-2">Comentario</div>
            <div>{request.comment || <span className="text-muted">Sin comentario</span>}</div>
          </Col>
        </Row>

        <Row className="mb-4 g-3">
          <Col md={4}>
            <div className="text-muted small">Cantidad</div>
            <div>{request.quantity}</div>
          </Col>
          <Col md={4}>
            <div className="text-muted small">Monto a reembolsar</div>
            <div className="fw-bold">{formatCurrency(request.refundAmount)}</div>
          </Col>
          <Col md={4}>
            <div className="text-muted small">Método</div>
            <div>{METHOD_LABEL[request.refundMethod]}</div>
          </Col>
        </Row>

        {request.evidenceFiles?.length > 0 && (
          <div className="mb-4">
            <div className="text-muted small mb-1">Evidencia adjunta</div>
            <Stack direction="horizontal" gap={2} className="flex-wrap">
              {request.evidenceFiles.map((f) => (
                <Badge key={f} bg="light" text="dark" className="border">📎 {f}</Badge>
              ))}
            </Stack>
          </div>
        )}

        <div className="text-muted small mb-2">Seguimiento</div>
        <RefundTimeline history={request.history} />

        <div className="text-muted small mt-3">Creada el {formatDate(request.createdAt)}</div>
      </Modal.Body>
    </Modal>
  );
}
