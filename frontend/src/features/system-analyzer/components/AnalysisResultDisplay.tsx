"use client";

import { useState } from "react";
import { Row, Col, Nav } from "react-bootstrap";
// Componentes e Tipos
import SystemArchitecture from "@/features/system-analyzer/components/SystemArchitecture";
import {
  AnalysisStructure,
  SystemArchitectureStructure,
} from "@/features/system-analyzer/types";

interface AnalysisResultDisplayProps {
  data: AnalysisStructure;
}

export default function AnalysisResultDisplay({
  data,
}: AnalysisResultDisplayProps) {
  // Estado para controlar a visualização ativa ('visual' ou 'json')
  const [viewMode, setViewMode] = useState<"visual" | "json">("visual");

  const architecture: SystemArchitectureStructure | null =
    data.architecture || null;

  return (
    <>
      <Row className="mb-4">
        <Col>
          <strong>Arquivo original</strong>
          <br />
          {data.file_name}
        </Col>
        <Col>
          <strong>Content Type</strong>
          <br />
          {data.content_type}
        </Col>
        <Col>
          <strong>Tamanho do arquivo</strong>
          <br />
          {data.file_size}
        </Col>
      </Row>
      <Nav variant="tabs" defaultActiveKey="/home">
        <Nav.Item>
          <Nav.Link
            eventKey="visual"
            active={viewMode === "visual"}
            onClick={() => setViewMode("visual")}
          >
            Arquitetura extraída
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            eventKey="json"
            active={viewMode === "json"}
            onClick={() => setViewMode("json")}
          >
            Developed Mode (JSON)
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Renderização Condicional baseada no estado viewMode */}
      {viewMode === "visual" ? (
        <div className="mt-3">
          {architecture && <SystemArchitecture data={architecture} />}
        </div>
      ) : (
        <div className="bg-light mt-3 p-3 rounded border">
          <pre style={{ margin: 0, fontSize: "0.85rem" }}>
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        </div>
      )}
    </>
  );
}
