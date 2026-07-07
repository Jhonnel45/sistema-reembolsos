import { Form, Badge, Stack } from 'react-bootstrap';

export default function EvidenceUpload({ files, onChange }) {
  const handleFiles = (e) => {
    const names = Array.from(e.target.files).map((f) => f.name);
    onChange([...files, ...names]);
  };

  const removeFile = (name) => {
    onChange(files.filter((f) => f !== name));
  };

  return (
    <Form.Group className="mb-4">
      <Form.Label className="fw-semibold">Fotos de evidencia (opcional)</Form.Label>
      <Form.Control type="file" accept="image/*" multiple onChange={handleFiles} />
      <Form.Text className="text-muted d-block mb-2">
        Ayuda a agilizar tu solicitud subiendo fotos del producto o del empaque.
      </Form.Text>
      {files.length > 0 && (
        <Stack direction="horizontal" gap={2} className="flex-wrap">
          {files.map((name) => (
            <Badge key={name} bg="light" text="dark" className="border d-flex align-items-center gap-2 py-2 px-2">
              📎 {name}
              <span role="button" onClick={() => removeFile(name)} style={{ cursor: 'pointer' }}>✕</span>
            </Badge>
          ))}
        </Stack>
      )}
    </Form.Group>
  );
}
