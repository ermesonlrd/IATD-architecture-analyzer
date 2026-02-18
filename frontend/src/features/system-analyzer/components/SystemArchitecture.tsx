"use client";

import { Accordion, Badge, Row, Col } from "react-bootstrap";
// Compoentes
import SystemComponent from "@/features/system-analyzer/components/SystemComponent";
import SystemAsset from "@/features/system-analyzer/components/SystemAsset";
import SystemDataFlow from "@/features/system-analyzer/components/SystemDataFlow";
import SystemTrustBoundary from "@/features/system-analyzer/components/SystemTrustBoundary";
// Tipos e interfaces
import {
  SystemArchitectureStructure,
  SystemComponentStructure,
  SystemAssetStructure,
  SystemDataFlowStructure,
  SystemTrustBoundaryStructure,
} from "@/features/system-analyzer/types";

interface SystemArchitectureProps {
  data: SystemArchitectureStructure;
}

export default function SystemArchitecture({ data }: SystemArchitectureProps) {
  const components: SystemComponentStructure[] = data.components || [];
  const assets: SystemAssetStructure[] = data.assets || [];
  const dataFlows: SystemDataFlowStructure[] = data.dataFlows || [];
  const trustBoundaries: SystemTrustBoundaryStructure[] =
    data.trustBoundaries || [];

  const componentsSize: number = components.length;
  const assetsSize: number = assets.length;
  const dataFlowsSize: number = dataFlows.length;
  const trustBoundariesSize: number = trustBoundaries.length;
  const extractExecutionTime: number = data.extractExecutionTime || 0;

  return (
    <>
      {data && (
        <Row className="mb-4">
          <Col>
            <Accordion defaultActiveKey="0">
              {components && (
                <Accordion.Item eventKey="0">
                  <Accordion.Header>
                    Componentes <Badge>{componentsSize}</Badge>
                  </Accordion.Header>
                  <Accordion.Body>
                    <Row className="g-3">
                      {Object.entries(components).map(([key, value]) => (
                        <Col md={6} key={key}>
                          <SystemComponent component={value} />
                        </Col>
                      ))}
                    </Row>
                  </Accordion.Body>
                </Accordion.Item>
              )}
              {assets && (
                <Accordion.Item eventKey="1">
                  <Accordion.Header>
                    Recursos (Assets) <Badge>{assetsSize}</Badge>
                  </Accordion.Header>
                  <Accordion.Body>
                    <Row className="g-3">
                      {Object.entries(assets).map(([key, value]) => (
                        <Col md={6} key={key}>
                          <SystemAsset asset={value} />
                        </Col>
                      ))}
                    </Row>
                  </Accordion.Body>
                </Accordion.Item>
              )}
              {dataFlows && (
                <Accordion.Item eventKey="2">
                  <Accordion.Header>
                    Fluxo de dados (Data Flow) <Badge>{dataFlowsSize}</Badge>
                  </Accordion.Header>
                  <Accordion.Body>
                    <Row className="g-3">
                      {Object.entries(dataFlows).map(([key, value]) => (
                        <Col md={6} key={key}>
                          <SystemDataFlow flow={value} />
                        </Col>
                      ))}
                    </Row>
                  </Accordion.Body>
                </Accordion.Item>
              )}
              {trustBoundaries && (
                <Accordion.Item eventKey="3">
                  <Accordion.Header>
                    Fronteiras de confiança (Trust Boundaries){" "}
                    <Badge>{trustBoundariesSize}</Badge>
                  </Accordion.Header>
                  <Accordion.Body>
                    <Row className="g-3">
                      {Object.entries(trustBoundaries).map(([key, value]) => (
                        <Col md={6} key={key}>
                          <SystemTrustBoundary boundary={value} />
                        </Col>
                      ))}
                    </Row>
                  </Accordion.Body>
                </Accordion.Item>
              )}
            </Accordion>
          </Col>
        </Row>
      )}
    </>
  );
}
