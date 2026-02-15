'use client'; // Necessário pois o Navbar do Bootstrap usa hooks/interatividade

// Importação otimizada conforme boas práticas [3]
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Link from 'next/link'; // Use o Link do Next para navegação SPA

export default function AppHeader() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand as={Link} href="/">Análise de arquitetura</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        {/* O atributo 'as={Link}' faz o Bootstrap usar o roteamento do Next */}
                        <Nav.Link as={Link} href="/">Início</Nav.Link>
                        <Nav.Link as={Link} href="/formulario">Analisar imagem</Nav.Link>
                        <Nav.Link as={Link} href="/health">Health check</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}