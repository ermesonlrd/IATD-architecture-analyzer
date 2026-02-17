'use client';

import { useState } from 'react';

import Nav from 'react-bootstrap/Nav';
import Badge from 'react-bootstrap/Badge';
import { Row, Col } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';

import SystemComponent from '@/features/system-analyzer/components/SystemComponent';
import SystemAsset from '@/features/system-analyzer/components/SystemAsset';
import { SystemComponentData, SystemAssetData, AnalysisData } from '@/features/system-analyzer/types';

interface AnalysisResultDisplayProps {
  data: AnalysisData;
}

export default function AnalysisResultDisplay({ data }: AnalysisResultDisplayProps) {
  // Estado para controlar a visualização ativa ('visual' ou 'json')
  const [viewMode, setViewMode] = useState<'visual' | 'json'>('visual');

  const components: SystemComponentData[] = data.architecture?.components || [];
  const assets: SystemAssetData[] = data.architecture?.assets || [];

  const componentsSize: number = components.length;
  const assetsSize: number = assets.length;

  return (
    <>
      <Nav variant="tabs" defaultActiveKey="/home">
        <Nav.Item>
          <Nav.Link
            eventKey="visual"
            active={viewMode === 'visual'}
            onClick={() => setViewMode('visual')}
          >
            Visualização Resumida
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            eventKey="json"
            active={viewMode === 'json'}
            onClick={() => setViewMode('json')}
          >
            Developed Mode (JSON)
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Renderização Condicional baseada no estado viewMode */}
      {viewMode === 'visual' ? (
        <div className="table-responsive mt-3">
          {data && (
            <>
              <Row className="mb-4">
                <Col>
                  <strong>Arquivo original</strong><br />{data.file_name}
                </Col>
                <Col>
                  <strong>Content Type</strong><br />{data.content_type}
                </Col>
                <Col>
                  <strong>Tamanho do arquivo</strong><br />{data.file_size}
                </Col>
              </Row>
              <Row className="mb-4">
                <Col>
                  <h2 className='h4'>Arquitetura extraída</h2>
                  <Accordion defaultActiveKey="0">
                    {components && (
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>Componentes <Badge>{componentsSize}</Badge></Accordion.Header>
                        <Accordion.Body>
                          <Row className="g-3">
                            {
                              Object.entries(components).map(([key, value]) => (
                                <Col md={6} key={key}>
                                  <SystemComponent component={value} />
                                </Col>
                              ))}
                          </Row>
                        </Accordion.Body>
                      </Accordion.Item>
                    )}
                    {components && (
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>Recursos (Assets) <Badge>{assetsSize}</Badge></Accordion.Header>
                        <Accordion.Body>
                          <Row className="g-3">
                            {
                              Object.entries(assets).map(([key, value]) => (
                                <Col md={6} key={key}>
                                  <SystemAsset asset={value} />
                                </Col>
                              ))}
                          </Row>
                        </Accordion.Body>
                      </Accordion.Item>
                    )}
                    <Accordion.Item eventKey="2">
                      <Accordion.Header>Fluxo de dados (Data Flow)</Accordion.Header>
                      <Accordion.Body>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, ...
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="3">
                      <Accordion.Header>Fronteiras de confiança (Trust Boundaries)</Accordion.Header>
                      <Accordion.Body>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, ...
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                </Col>
              </Row>
            </>
          )}
        </div>
      ) : (
        <div className="bg-light mt-3 p-3 rounded border">
          <pre style={{ margin: 0, fontSize: '0.85rem' }}>
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        </div>
      )}
    </>
  );
}