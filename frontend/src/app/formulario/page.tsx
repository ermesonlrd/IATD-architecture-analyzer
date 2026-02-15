'use client';

import { useState } from 'react';
// Importação otimizada: traz apenas os componentes necessários [1]
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';

export default function PaginaFormulario() {
  // Estado para armazenar o arquivo selecionado
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [mensagem, setMensagem] = useState<string>('');

  // Manipulador para quando o arquivo é alterado
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setArquivo(e.target.files[0]);
    }
  };

  // Manipulador de envio do formulário [2]
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Previne o recarregamento da página

    if (!arquivo) {
      setMensagem('Por favor, selecione um arquivo.');
      return;
    }

    // Aqui você integraria com uma Server Action ou API Route para upload
    // Ex: uploadFile(arquivo);
    setMensagem(`Arquivo "${arquivo.name}" pronto para envio!`);
  };

  return (
    <Container className="mt-2">
      <Row className="justify-content-md-center">
        <Col md={6}>
          <h2 className="mb-4">Upload de Arquivo</h2>
          
          {mensagem && (
            <Alert variant="info" onClose={() => setMensagem('')} dismissible>
              {mensagem}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            {/* Campo de Arquivo Estilizado pelo Bootstrap */}
            <Form.Group className="mb-3" controlId="formArquivo">
              <Form.Label>Selecione o arquivo</Form.Label>
              <Form.Control 
                type="file" 
                onChange={handleFileChange}
                accept=".pdf,.jpg,.png"
              />
              <Form.Text className="text-muted">
                Formatos aceitos: PDF, JPG, PNG.
              </Form.Text>
            </Form.Group>

            <div className="d-grid gap-2">
              <Button variant="primary" type="submit" size="lg">
                Enviar Arquivo
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}