import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => (
  <footer className="bg-dark text-light">
    <Container>
      <Row>
        <Col className="text-center text-secondary small py-3">
          &copy; {new Date().getFullYear()} Daivel Universal Software Solutions. All rights reserved.
        </Col>
      </Row>
    </Container>
  </footer>
);

export default Footer;
