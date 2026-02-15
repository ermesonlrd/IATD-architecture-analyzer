import Spinner from 'react-bootstrap/Spinner';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function Loading() {
  return (
    <Container className="mt-3">
      <Row className="justify-content-md-center">
        <Col md={6}> 
          <h1 className="h2 mb-4">System status</h1>
          
          <div className="text-center py-5">            
            <Spinner animation="border" role="status" variant="primary">
              <span className="visually-hidden">Carregando...</span>
            </Spinner>
            <p className="mt-2 text-muted">Obtendo informações do servidor...</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
}