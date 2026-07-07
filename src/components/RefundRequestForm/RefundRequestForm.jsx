import { useMemo, useState } from 'react';
import { Card, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import OrderSelector from './OrderSelector.jsx';
import ReasonSelector from './ReasonSelector.jsx';
import EvidenceUpload from './EvidenceUpload.jsx';
import { mockOrders } from '../../mocks/mockOrders.js';
import { validateRefundRequestInput } from '../../utils/validators.js';
import { RefundPolicyFactory } from '../../domain/strategies/RefundPolicyFactory.js';
import { RefundRequest } from '../../domain/entities/RefundRequest.js';
import { formatCurrency, METHOD_LABEL } from '../../utils/formatters.js';
import { useRefundContext } from '../../context/RefundContext.jsx';

const initialState = {
  orderId: '',
  orderItemId: '',
  reason: '',
  quantity: 1,
  comment: '',
  evidenceFiles: [],
};

export default function RefundRequestForm({ onCreated }) {
  const { notifier } = useRefundContext();
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const selectedOrder = mockOrders.find((o) => o.id === form.orderId);
  const selectedItem = selectedOrder?.items.find((i) => i.id === form.orderItemId);

  const patch = (changes) => setForm((prev) => ({ ...prev, ...changes }));

  // Vista previa en vivo del cálculo de reembolso (Strategy) antes de enviar.
  const preview = useMemo(() => {
    if (!selectedItem || !form.reason) return null;
    try {
      const draft = new RefundRequest({
        orderId: form.orderId,
        orderItem: selectedItem.name,
        reason: form.reason,
        quantity: form.quantity,
        unitPrice: selectedItem.price,
      });
      const policy = RefundPolicyFactory.getPolicy(form.reason);
      return policy.calculate(draft);
    } catch {
      return null;
    }
  }, [selectedItem, form.reason, form.quantity, form.orderId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const input = {
      orderId: form.orderId,
      orderItem: selectedItem?.name,
      reason: form.reason,
      quantity: form.quantity,
      unitPrice: selectedItem?.price,
      comment: form.comment,
      evidenceFiles: form.evidenceFiles,
    };
    const validationErrors = validateRefundRequestInput(input);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const created = await onCreated(input);
      setForm(initialState);
      setErrors({});
      return created;
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors);
      else notifier.error(err.message ?? 'No se pudo crear la solicitud');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="shadow-sm border-0">
      <Card.Body className="p-4">
        <Card.Title as="h5" className="mb-3">Solicitar reembolso o devolución</Card.Title>
        <Form onSubmit={handleSubmit} noValidate>
          <OrderSelector
            orderId={form.orderId}
            orderItemId={form.orderItemId}
            errors={errors}
            onChange={(c) => patch(c)}
          />
          <ReasonSelector
            reason={form.reason}
            quantity={form.quantity}
            maxQuantity={selectedItem?.qty}
            comment={form.comment}
            errors={errors}
            onChange={(c) => patch(c)}
          />
          <EvidenceUpload
            files={form.evidenceFiles}
            onChange={(files) => patch({ evidenceFiles: files })}
          />

          {preview && (
            <Alert variant="success" className="d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">Estimado a recibir</div>
                <small className="text-muted">Se confirma al aprobarse tu solicitud</small>
              </div>
              <Row className="text-end g-0">
                <Col>
                  <div className="fs-5 fw-bold">{formatCurrency(preview.amount)}</div>
                  <small className="text-muted">{METHOD_LABEL[preview.method]}</small>
                </Col>
              </Row>
            </Alert>
          )}

          <div className="d-flex justify-content-end gap-2 mt-3">
            <Button variant="outline-secondary" type="button" onClick={() => { setForm(initialState); setErrors({}); }}>
              Limpiar
            </Button>
            <Button variant="success" type="submit" disabled={submitting} style={{ backgroundColor: '#1F6F5C', borderColor: '#1F6F5C' }}>
              {submitting ? 'Enviando…' : 'Enviar solicitud'}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}
