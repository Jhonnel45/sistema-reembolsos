import { Modal, Button } from 'react-bootstrap';

export default function ConfirmDialog({ show, title, body, confirmLabel = 'Confirmar', variant = 'danger', onConfirm, onCancel }) {
  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title as="h6">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{body}</Modal.Body>
      <Modal.Footer>
        <Button variant="light" onClick={onCancel}>Volver</Button>
        <Button variant={variant} onClick={onConfirm}>{confirmLabel}</Button>
      </Modal.Footer>
    </Modal>
  );
}
