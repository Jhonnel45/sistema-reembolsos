import { useState } from 'react';
import { Container, Tabs, Tab } from 'react-bootstrap';
import Header from './components/layout/Header.jsx';
import RefundRequestForm from './components/RefundRequestForm/RefundRequestForm.jsx';
import RefundList from './components/RefundList/RefundList.jsx';
import ToastContainer from './components/common/ToastContainer.jsx';
import { RefundProvider } from './context/RefundContext.jsx';
import { useRefunds } from './hooks/useRefunds.js';

function Portal() {
  const { requests, loading, error, createRequest, cancelRequest } = useRefunds();
  const [tab, setTab] = useState('new');

  const handleCreated = async (input) => {
    const created = await createRequest(input);
    setTab('history');
    return created;
  };

  return (
    <>
      <Header />
      <Container style={{ maxWidth: 900, paddingTop: 100, paddingBottom: 60 }}>
        <div className="mb-4">
          <h3 className="fw-bold mb-1">Reembolsos y devoluciones</h3>
          <p className="text-muted">Solicita, revisa y da seguimiento a tus reembolsos en un solo lugar.</p>
        </div>

        <Tabs activeKey={tab} onSelect={setTab} className="mb-4">
          <Tab eventKey="new" title="Nueva solicitud">
            <RefundRequestForm onCreated={handleCreated} />
          </Tab>
          <Tab eventKey="history" title={`Mis solicitudes ${requests.length ? `(${requests.length})` : ''}`}>
            <RefundList
              requests={requests}
              loading={loading}
              error={error}
              onCancel={cancelRequest}
            />
          </Tab>
        </Tabs>
      </Container>
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <RefundProvider>
      <Portal />
    </RefundProvider>
  );
}
