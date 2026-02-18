"use client";

import Markdown from "react-markdown";
// Tipos e interfaces
import { ThreatReportsStructure } from "@/features/system-analyzer/types";
import { Row, Col } from "react-bootstrap";

interface ThreatReportsProps {
  data: ThreatReportsStructure;
}

export default function ThreatReports({ data }: ThreatReportsProps) {
  const threatReports: ThreatReportsStructure = data || {};

  return (
    <>
      {data && (
        <>
          <Row className="mb-4">
            <Col>
              <Markdown>
                {threatReports["threatModelingReportTranslated"] ||
                  threatReports["threatModelingReport"]}
              </Markdown>
            </Col>
          </Row>
        </>
      )}
    </>
  );
}
