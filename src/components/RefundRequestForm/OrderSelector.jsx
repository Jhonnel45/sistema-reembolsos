import { Form, Row, Col, Card } from 'react-bootstrap';
import { mockOrders } from '../../mocks/mockOrders.js';
import { formatCurrency, formatDate } from '../../utils/formatters.js';

export default function OrderSelector({ orderId, orderItemId, onChange, errors }) {
  const selectedOrder = mockOrders.find((o) => o.id === orderId);

  return (
    <Card className="mb-3 border-0 bg-light-subtle">
      <Card.Body>
        <Row className="g-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label className="fw-semibold">Selecciona el pedido</Form.Label>
              <Form.Select
                isInvalid={!!errors.orderId}
                value={orderId}
                onChange={(e) => onChange({ orderId: e.target.value, orderItemId: '' })}
              >
                <option value="">-- Elige un pedido entregado --</option>
                {mockOrders.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.id} · entregado el {formatDate(o.deliveredAt)}
                  </option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.orderId}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label className="fw-semibold">Producto a devolver</Form.Label>
              <Form.Select
                isInvalid={!!errors.orderItem}
                disabled={!selectedOrder}
                value={orderItemId}
                onChange={(e) => onChange({ orderItemId: e.target.value })}
              >
                <option value="">-- Elige un producto --</option>
                {selectedOrder?.items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.image} {item.name} · {formatCurrency(item.price)}
                  </option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.orderItem}</Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}
