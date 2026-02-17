import { Card, Badge, ListGroup, Row, Col } from 'react-bootstrap';
import { SystemComponentData } from '@/features/system-analyzer/types';

interface SystemComponentProps {
    component: SystemComponentData;
}

const TRUST_VARIANTS: Record<string, string> = {
    untrusted: 'danger',
    edge: 'warning',
    restricted: 'primary',
    internal: 'success',
    dmz: 'success',
    'external-service': 'success',
};

export default function SystemComponent({ component }: SystemComponentProps) {
    const trustVariant = TRUST_VARIANTS[component.trustLevel.toLowerCase()] ?? 'secondary';

    return (
        <Card className="mb-3 shadow-sm h-100">
            <Card.Header className="d-flex justify-content-between align-items-center">
                <strong>{component.name}</strong>
                <Badge bg="primary">{component.type}</Badge>
            </Card.Header>

            <Card.Body>
                <Card.Text className="text-muted mb-4">
                    {component.description}
                </Card.Text>

                <Row>
                    <Col md={6}>
                        <h6 className="small text-uppercase text-muted fw-bold">Detalhes Técnicos</h6>
                        <ListGroup variant="flush" className="small">
                            <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
                                ID do Sistema:
                                <span className="font-monospace">{component.id}</span>
                            </ListGroup.Item>
                            <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
                                Nível de Confiança:
                                <Badge bg={trustVariant}>{component.trustLevel}</Badge>
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>

                    <Col md={6} className="mt-3 mt-md-0">
                        <h6 className="small text-uppercase text-muted fw-bold">Ativos Relacionados</h6>
                        <div className="d-flex flex-wrap gap-2">
                            {component.assets.map((asset, index) => (
                                <Badge key={index} bg="info" text="dark" className="fw-normal">
                                    {asset}
                                </Badge>
                            ))}
                        </div>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
}