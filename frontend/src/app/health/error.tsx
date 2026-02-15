'use client'; // Componentes de erro DEVEM ser Client Components

import { startTransition, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import { useRouter } from 'next/navigation';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Erro capturado pelo Next.js:', error);
    }, [error]);

    const router = useRouter();

    return (
        <Container className="mt-5">
            <Row className="justify-content-md-center">
                <Col md={6} className="text-center">
                    <Alert variant="danger">
                        <Alert.Heading>Ops! Algo deu errado.</Alert.Heading>
                        <p>
                            Não foi possível carregar as informações do sistema.
                        </p>
                        <hr />
                        <p className="mb-0 text-muted" style={{ fontSize: '0.9rem' }}>
                            Detalhe: {error.message || 'Erro desconhecido'}
                        </p>
                    </Alert>

                    <div className="d-grid gap-2">
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => {
                                // O router.refresh() invalida o cache do cliente e faz uma nova requisição ao servidor
                                startTransition(() => {
                                    router.refresh();
                                    reset();
                                });
                            }}
                        >
                            Tentar Novamente
                        </Button>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}