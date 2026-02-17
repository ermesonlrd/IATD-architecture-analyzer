"use client";

import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Stack from "react-bootstrap/Stack";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

import { SystemDataFlowStructure } from "@/features/system-analyzer/types";

interface SystemDataFlowProps {
  flow: SystemDataFlowStructure;
}

export default function SystemDataFlow({ flow }: SystemDataFlowProps) {
  // 2. Lógica de cores baseada na classificação (Risco)
  const getClassificationVariant = (level: string) => {
    switch (level?.toLowerCase()) {
      case "public":
        return "success"; // Verde: Baixo risco
      case "internal":
        return "info"; // Azul: Risco moderado/interno
      case "confidential":
        return "warning"; // Amarelo: Cuidado necessário
      case "restricted":
        return "danger"; // Vermelho: Alto risco
      default:
        return "secondary";
    }
  };

  const badgeVariant = getClassificationVariant(flow.dataClassification);

  return (
    <Card className="mb-3 shadow-sm border-0 h-100">
      <Card.Body>
        {/* 3. Visualização do Fluxo (Origem -> Destino) */}
        <Row className="align-items-center mb-3 text-center text-md-start">
          {/* Origem */}
          <Col md={5}>
            <div className="p-2 border rounded bg-light text-break">
              <small
                className="text-muted d-block text-uppercase"
                style={{ fontSize: "0.7rem" }}
              >
                Origem (Source)
              </small>
              <strong>{flow.source}</strong>
            </div>
          </Col>

          {/* Seta Indicativa */}
          <Col md={2} className="text-center py-2 py-md-0">
            <span className="fs-4 text-muted">➔</span>
          </Col>

          {/* Destino */}
          <Col md={5}>
            <div className="p-2 border rounded bg-light text-break">
              <small
                className="text-muted d-block text-uppercase"
                style={{ fontSize: "0.7rem" }}
              >
                Destino (Destination)
              </small>
              <strong>{flow.destination}</strong>
            </div>
          </Col>
        </Row>

        <hr className="my-2 text-muted opacity-25" />

        {/* 4. Detalhes e Classificação */}
        <Stack
          direction="horizontal"
          gap={3}
          className="align-items-center mt-3"
        >
          <div className="me-auto">
            <small className="text-muted d-block font-monospace">
              ID: {flow.id}
            </small>
            <span>{flow.description}</span>
          </div>

          <div className="text-end">
            <small
              className="text-muted d-block mb-1"
              style={{ fontSize: "0.75rem" }}
            >
              Classificação
            </small>
            <Badge bg={badgeVariant} className="text-uppercase px-3 py-2">
              {flow.dataClassification}
            </Badge>
          </div>
        </Stack>
      </Card.Body>
    </Card>
  );
}
