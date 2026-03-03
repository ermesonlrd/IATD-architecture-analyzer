"use client"; // Obrigatório para formulários interativos e hooks

// React e Hooks
import { useActionState, useEffect, useState } from "react"; // Hook do React 19 / Next.js 15+
import dynamic from "next/dynamic";
// Componentes Bootstrap
import Container from "react-bootstrap/Container";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

// Services e Actions
import { analyzeFileAction } from "@/features/system-analyzer/actions/analyze";
import type { ActionState } from "@/features/system-analyzer/types";

// Componentes
import AnalysisResultDisplay from "@/features/system-analyzer/components/AnalysisResultDisplay";
import { useJsonStorage } from "@/lib/useJsonStorage";
import { Nav } from "react-bootstrap";
// com a configuração { ssr: false }, o componente será carregado apenas no cliente
// ver https://nextjs.org/docs/messages/react-hydration-error
const JsonFileList = dynamic(() => import("@/components/JsonFileList"), {
  ssr: false,
});

// Estado inicial antes da primeira submissão
const initialState: ActionState = {
  success: false,
  message: "",
  data: null,
};

export default function AnalyzeFormPage() {
  // useActionState retorna:
  // state: o valor retornado pela action (inicialmente initialState)
  // formAction: a função para ligar no <form action={...}>
  // isPending: booleano automático indicando se a action está rodando
  const [state, formAction, isPending] = useActionState(
    analyzeFileAction,
    initialState,
  );

  // Controla se o usuário quer fazer uma nova análise
  const [showNewAnalysis, setShowNewAnalysis] = useState(false);

  const { files, addFile, removeFile, downloadFile, clearAll } =
    useJsonStorage();

  useEffect(() => {
    // Garante que a ação rodou (state mudou) e já terminou (isPending é false)
    if (!isPending && state !== initialState) {
      if (state.success) {
        const fileName = state.data?.fileName || "analise-stride";
        const nameWithoutExt = fileName.substring(0, fileName.lastIndexOf("."));
        addFile(nameWithoutExt, state.data);
      }
    }
  }, [isPending, state, addFile]);

  // Função para resetar e mostrar o formulário novamente
  const handleNewAnalysis = () => {
    setShowNewAnalysis(true);
  };

  // Determina se deve mostrar o formulário
  const shouldShowForm = state === initialState || showNewAnalysis;

  return (
    <Container className="mt-2" fluid>
      <Row>
        <Col>
          <Row className="justify-content-md-center">
            {shouldShowForm ? (
              <Col md={6}>
                <h1 className="h2 text-center">Análise de ameaças</h1>
                <p className="text-muted text-center">
                  Análise de ameaças utilizando a metodologia STRIDE.
                </p>

                {/* Exibe erro se houver (vindo do estado da action) */}
                {!state.success && state.message && (
                  <Alert variant="danger">{state.message}</Alert>
                )}
                <Form
                  action={formAction}
                  onSubmit={() => setShowNewAnalysis(false)}
                >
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
                      Selecione o arquivo com a arquitetura da solução. Formatos
                      aceitos: PDF, JPG, PNG ou JSON.
                    </Form.Text>
                    <Form.Control.Feedback type="invalid">
                      {/* {errors.file} */}
                    </Form.Control.Feedback>
                  </Form.Group>

                  {/* Botão de Envio com Estado de Loading */}
                  <div className="d-grid gap-2 mb-4">
                    {/* O isPending desabilita o botão automaticamente durante o envio */}
                    <Button
                      variant="primary"
                      type="submit"
                      disabled={isPending}
                      size="lg"
                    >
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
                        "Enviar para Análise"
                      )}
                    </Button>
                  </div>
                </Form>
              </Col>
            ) : (
              <Col>
                <Nav className="justify-content-end">
                  <Nav.Item>
                    <Nav.Link eventKey="link-1">
                      <Button
                        variant="outline-primary"
                        onClick={handleNewAnalysis}
                      >
                        Nova análise
                      </Button>
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="link-2">
                      <Button variant="outline-primary">Imprimir</Button>
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Col>
            )}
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
        </Col>
        <Col md={3}>
          <h2 className="h3">Arquivos</h2>
          <JsonFileList
            files={files}
            onDownload={downloadFile}
            onRemove={removeFile}
            onClearAll={clearAll}
          />
        </Col>
      </Row>
    </Container>
  );
}
