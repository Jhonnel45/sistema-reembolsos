import { Card, Button, Row, Col } from 'react-bootstrap';
import StatusBadge from './StatusBadge.jsx';
import { formatCurrency, formatDate, REASON_LABEL } from '../../utils/formatters.js';

export default function RefundCard({ request, onOpenDetail, onCancel }) {
  return (
    <Card className="mb-3 border-0 shadow-sm">
      <Card.Body>
        <Row className="align-items-center g-3">
          <Col md={6}>
            <div className="d-flex align-items-center gap-2 mb-1">
              <span className="fw-semibold">{request.id}</span>
              <StatusBadge status={request.status} />
            </div>
            <div className="text-muted small">{request.orderItem}</div>
            <div className="text-muted small">{REASON_LABEL[request.reason]}</div>
          </Col>
          <Col md={3} className="text-md-end">
            <div className="fw-bold">{formatCurrency(request.refundAmount)}</div>
            <div className="text-muted small">{formatDate(request.createdAt)}</div>
          </Col>
          <Col md={3} className="d-flex justify-content-md-end gap-2">
            <Button size="sm" variant="outline-secondary" onClick={() => onOpenDetail(request)}>
              Ver detalle
            </Button>
            {request.isCancellable() && (
              <Button size="sm" variant="outline-danger" onClick={() => onCancel(request)}>
                Cancelar
              </Button>
            )}
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}
