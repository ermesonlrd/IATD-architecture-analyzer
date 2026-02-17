"use client";

import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Stack from "react-bootstrap/Stack";

import { SystemTrustBoundaryStructure } from "@/features/system-analyzer/types";

interface SystemTrustBoundaryProps {
  boundary: SystemTrustBoundaryStructure;
}

export default function SystemTrustBoundary({
  boundary,
}: SystemTrustBoundaryProps) {
  return (
    <Card
      className="mb-3 shadow-sm h-100"
      // Estilo customizado para simular uma fronteira de diagrama (borda tracejada)
      style={{
        borderStyle: "dashed",
        borderWidth: "2px",
        borderColor: "#adb5bd",
      }}
    >
      <Card.Body>
        <Stack gap={2}>
          {/* Cabeçalho com Nome e ID */}
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h6 className="fw-bold text-danger mb-0">🚧 {boundary.name}</h6>
              <small
                className="text-muted font-monospace"
                style={{ fontSize: "0.75rem" }}
              >
                ID: {boundary.id}
              </small>
            </div>
          </div>

          {/* Descrição */}
          <Card.Text className="text-secondary small">
            {boundary.description}
          </Card.Text>

          <hr className="my-1 text-muted opacity-25" />

          {/* Lista de Componentes Internos */}
          <div>
            <small
              className="text-uppercase text-muted fw-bold"
              style={{ fontSize: "0.7rem" }}
            >
              Componentes nesta fronteira:
            </small>
            <div className="d-flex flex-wrap gap-2 mt-2">
              {boundary.components.length > 0 ? (
                boundary.components.map((component, index) => (
                  <Badge
                    key={index}
                    bg="light"
                    text="dark"
                    className="border border-secondary fw-normal"
                  >
                    {component}
                  </Badge>
                ))
              ) : (
                <small className="text-muted fst-italic">
                  Nenhum componente listado.
                </small>
              )}
            </div>
          </div>
        </Stack>
      </Card.Body>
    </Card>
  );
}
