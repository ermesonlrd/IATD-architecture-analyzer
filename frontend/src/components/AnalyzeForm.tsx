"use client";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import type { ActionState } from "@/features/system-analyzer/types";

interface AnalyzeFormProps {
  formAction: (payload: FormData) => void;
  isPending: boolean;
  state: ActionState;
  onSubmit: () => void;
}

export default function AnalyzeForm({
  formAction,
  isPending,
  state,
  onSubmit,
}: AnalyzeFormProps) {
  return (
    <>
      {!state.success && state.message && (
        <Alert variant="danger">{state.message}</Alert>
      )}

      <Form action={formAction} onSubmit={onSubmit}>
        <Form.Group className="mb-3" controlId="formFile">
          <Form.Label>Arquivo</Form.Label>
          <Form.Control
            type="file"
            required
            name="file"
            accept=".pdf,.jpg,.png,.json,application/json"
          />
          <Form.Text className="text-muted">
            Selecione o arquivo com a arquitetura da solução. Formatos aceitos:
            PDF, JPG, PNG ou JSON.
          </Form.Text>
        </Form.Group>

        <div className="d-grid gap-2 mb-4">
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
              "Enviar para Análise"
            )}
          </Button>
        </div>
      </Form>
    </>
  );
}