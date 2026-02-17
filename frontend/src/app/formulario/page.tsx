'use client'; // Obrigatório para formulários interativos e hooks

// React e Hooks
import { useActionState } from 'react'; // Hook do React 19 / Next.js 15+
// Componentes Bootstrap
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

// Services e Actions
import { analyzeJsonAction } from '@/features/system-analyzer/actions/analyze';
import type { ActionState } from '@/features/system-analyzer/types';

// Componentes
import AnalysisResultDisplay from '@/features/system-analyzer/components/AnalysisResultDisplay';


// Estado inicial antes da primeira submissão
const initialState: ActionState = {
  success: false,
  message: '',
  data: null
};


export default function JsonAnalyzerPage() {
  // useActionState retorna:
  // state: o valor retornado pela action (inicialmente initialState)
  // formAction: a função para ligar no <form action={...}>
  // isPending: booleano automático indicando se a action está rodando
  const [state, formAction, isPending] = useActionState(analyzeJsonAction, initialState);

  return (
    <Container className="mt-2">
      <Row className="justify-content-md-center">
        <Col md={6}>
          <h1 className="h2 text-center">Análise de ameaças</h1>
          <p className="text-muted text-center">Análise de ameaças utilizando a metodologia STRIDE.</p>

          {/* Exibe erro se houver (vindo do estado da action) */}
          {!state.success && state.message && (
            <Alert variant="danger">
              {state.message}
            </Alert>
          )}        
          <Form action={formAction}>
            <Form.Group className="mb-3" controlId="formFile">
              <Form.Label>Arquivo</Form.Label>
              <Form.Control
                type="file"
                required
                name="file"
                // isInvalid={!!errors.file}
                accept=".pdf,.jpg,.png,.json,application/json"
              />
              <Form.Text className="text-muted">
                Selecione o arquivo com a arquitetura da solução. Formatos aceitos: PDF, JPG, PNG ou JSON.
              </Form.Text>
              <Form.Control.Feedback type="invalid">
                {/* {errors.file} */}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Botão de Envio com Estado de Loading */}
            <div className="d-grid gap-2 mb-4">
              {/* O isPending desabilita o botão automaticamente durante o envio */}
              <Button variant="primary" type="submit" disabled={isPending} size="lg">
                {isPending ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                      className="me-2"
                    />
                    Processando...
                  </>
                ) : (
                  'Enviar para Análise'
                )}
              </Button>
            </div>
          </Form>
          </Col>
      </Row>
      <Row>
        <Col>
          <>
            {state.success && state.data && (
              <AnalysisResultDisplay data={state.data} />
            )}
          </>
        </Col>
      </Row>
    </Container>
  );
}