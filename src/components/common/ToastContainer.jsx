import { ToastContainer as BSToastContainer, Toast } from 'react-bootstrap';
import { useNotifications } from '../../hooks/useNotifications.js';

export default function ToastContainer() {
  const { toasts, dismiss } = useNotifications();

  return (
    <BSToastContainer position="bottom-end" className="p-3" style={{ zIndex: 1080 }}>
      {toasts.map((t) => (
        <Toast key={t.id} bg={t.type} onClose={() => dismiss(t.id)} delay={4000} autohide>
          <Toast.Header closeVariant={t.type === 'danger' || t.type === 'success' ? 'white' : undefined}>
            <strong className="me-auto">Notificación</strong>
          </Toast.Header>
          <Toast.Body className={t.type === 'danger' || t.type === 'success' ? 'text-white' : ''}>
            {t.message}
          </Toast.Body>
        </Toast>
      ))}
    </BSToastContainer>
  );
}
