import { Navbar, Container } from 'react-bootstrap';

export default function Header() {
  return (
    <Navbar bg="white" className="border-bottom shadow-sm py-3" fixed="top">
      <Container>
        <Navbar.Brand href="#" className="fw-bold d-flex align-items-center gap-2">
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{ width: 36, height: 36, background: '#1F6F5C', color: 'white', fontSize: 18 }}
          >
            ↺
          </span>
          Centro de Reembolsos
        </Navbar.Brand>
        <span className="text-muted small">Mi cuenta &middot; Pedidos</span>
      </Container>
    </Navbar>
  );
}
