"use client";

import { useState } from "react";
import { Row, Col, Tab, Tabs } from "react-bootstrap";
// Componentes e Tipos
import SystemArchitecture from "@/features/system-analyzer/components/SystemArchitecture";
import ThreatReports from "@/features/system-analyzer/components/ThreatReports";
import {
  AnalysisStructure,
  SystemArchitectureStructure,
  ThreatReportsStructure,
} from "@/features/system-analyzer/types";

interface AnalysisResultDisplayProps {
  data: AnalysisStructure;
}

export default function AnalysisResultDisplay({
  data,
}: AnalysisResultDisplayProps) {
  const [viewMode, setViewMode] = useState("report");

  const architecture: SystemArchitectureStructure | null =
    data.architecture || null;
  const threatReports: ThreatReportsStructure | null =
    data.threatReports || null;
  const architectureExecutionTime: number =
    data.extractArchitectureExecutionTime || 0;
  const threatModelingExecutionTime: number =
    data.threatModelingExecutionTime || 0;

  return (
    <>
      <div id="file-info">
        <Row className="mb-4">
          <Col>
            <strong>Arquivo original</strong>
            <br />
            {data.fileName}
          </Col>
          <Col>
            <strong>Content Type</strong>
            <br />
            {data.contentType}
          </Col>
          <Col>
            <strong>Tamanho do arquivo</strong>
            <br />
            {data.fileSize}
          </Col>
          <Col>
            <strong>Modelo</strong>
            <br />
            {data.model}
          </Col>
        </Row>
      </div>
      <Tabs
        id="tabs-view-mode"
        activeKey={viewMode}
        onSelect={(k) => k && setViewMode(k)}
        className="mb-3"
      >
        <Tab eventKey="report" title="Relatórios de Ameaças">
          <p className="mb-3">
            Tempo de execução: {threatModelingExecutionTime.toFixed(2)} segundos
          </p>
          {threatReports && <ThreatReports data={threatReports} />}
        </Tab>
        <Tab eventKey="architecture" title="Arquitetura extraída">
          <p className="mb-3">
            Tempo de execução: {architectureExecutionTime.toFixed(2)} segundos
          </p>
          {architecture && <SystemArchitecture data={architecture} />}
        </Tab>
        <Tab eventKey="json" title="JSON">
          <pre style={{ margin: 0, fontSize: "0.85rem" }}>
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        </Tab>
      </Tabs>
    </>
  );
}
