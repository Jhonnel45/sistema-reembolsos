import { Form, Row, Col } from 'react-bootstrap';
import { REFUND_REASON } from '../../domain/entities/RefundRequest.js';
import { REASON_LABEL } from '../../utils/formatters.js';

export default function ReasonSelector({ reason, quantity, maxQuantity, comment, onChange, errors }) {
  return (
    <>
      <Row className="g-3 mb-3">
        <Col md={8}>
          <Form.Group>
            <Form.Label className="fw-semibold">Motivo de la devolución</Form.Label>
            <Form.Select
              isInvalid={!!errors.reason}
              value={reason}
              onChange={(e) => onChange({ reason: e.target.value })}
            >
              <option value="">-- Selecciona un motivo --</option>
              {Object.values(REFUND_REASON).map((r) => (
                <option key={r} value={r}>{REASON_LABEL[r]}</option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.reason}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group>
            <Form.Label className="fw-semibold">Cantidad</Form.Label>
            <Form.Control
              type="number"
              min={1}
              max={maxQuantity || 1}
              isInvalid={!!errors.quantity}
              value={quantity}
              onChange={(e) => onChange({ quantity: Number(e.target.value) })}
            />
            <Form.Control.Feedback type="invalid">{errors.quantity}</Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">Cuéntanos más (opcional)</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          maxLength={500}
          isInvalid={!!errors.comment}
          placeholder="Describe brevemente qué pasó con tu producto..."
          value={comment}
          onChange={(e) => onChange({ comment: e.target.value })}
        />
        <Form.Text className="text-muted">{comment.length}/500 caracteres</Form.Text>
      </Form.Group>
    </>
  );
}
