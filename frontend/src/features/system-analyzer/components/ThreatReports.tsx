// "use client";

import Markdown from "react-markdown";
// Tipos e interfaces
import { ThreatReportsStructure } from "@/features/system-analyzer/types";
import { Row, Col, Table } from "react-bootstrap";

interface ThreatReportsProps {
  data: ThreatReportsStructure;
}

export default function ThreatReports({ data }: ThreatReportsProps) {
  const threatReports: ThreatReportsStructure = data || {};

  return (
    <div>
      {data && (
        <div id="analysis-result">
          <Row className="mb-4">
            <Col>
              <Markdown>
                {threatReports["threatModelingReportTranslated"] ||
                  threatReports["threatModelingReport"]}
              </Markdown>
            </Col>
          </Row>
          <Row>
            <Col>
              <h2 className="h3">Tabela de priorização de ameaças</h2>
              <Table striped hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Elementos afetados</th>
                    <th>Categoria STRIDE</th>
                    <th>Descrição da ameaça</th>
                    <th>Impacto</th>
                    <th>Mitigação proposta</th>
                    <th>Notas</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    threatReports["strideThreatReportTranslated"] ||
                    threatReports["strideThreatReport"] || []
                  ).map((entry, index) => (
                    <tr key={index}>
                      <td>{entry.id}</td>
                      <td>{entry.affectedElements}</td>
                      <td>{entry.strideCategory}</td>
                      <td>{entry.threatDescription}</td>
                      <td>{entry.impact}</td>
                      <td>{entry.proposedMitigation}</td>
                      <td>{entry.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Col>
          </Row>
        </div>
      )}
    </div>
  );
}
