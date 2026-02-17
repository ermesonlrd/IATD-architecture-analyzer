import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Badge from 'react-bootstrap/Badge';
import { getSystemHealth } from '@/features/system-analyzer/services/health';

// A página é async para permitir o fetch direto no servidor (RSC)
export default async function PageHealth() {
  const status = await getSystemHealth();

  return (
    <Container className="mt-3">
      <Row className="justify-content-md-center">
        <Col md={6}>
          <h1 className="h2 mb-4">System status</h1>
          
          <div className="border p-4 rounded shadow-sm">
            <p className="lead">
              Status: 
              <Badge bg="warning" text="dark" className="ms-2">
                {status.status}
              </Badge>
            </p>
            <hr />
            <p><strong>OpenAI API Base:</strong> {status.openai_api_base}</p>
            <p><strong>OpenAI Model:</strong> {status.openai_model}</p>
            <p><strong>System Prompt:</strong> {status.sytem_prompt}</p>
            <p><strong>User Prompt:</strong> {status.user_prompt}</p>
            
            <div className="mt-3">
              <strong>LLM Response:</strong>
              <pre className="bg-light p-3 mt-2 border rounded">
                {JSON.stringify(status.llm_response, null, 2)}
              </pre>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}