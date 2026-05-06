// ─── Composant : pied de page (Footer) ───────────────────────────────────────
import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import '../styles/Footer.css'
const legalLinks = [
  { label: 'Mentions légales', path: '/legales/mentions-legales' },
  { label: 'Données personnelles', path: '/legales/donnees-personnelles' },
  { label: 'Accessibilité', path: '/legales/accessibilite' },
  { label: 'Cookies', path: '/legales/cookies' },
];

const Footer: React.FC = () => (
  <footer className="site-footer" aria-label="Pied de page">
    <Container>
      <Row className="align-items-start gy-4">
        {/* Coordonnées */}
        <Col xs={12} md={6} lg={5}>
          <address className="footer-address" aria-label="Adresse et coordonnées">
            101 cours Charlemagne<br />
            CS 20033<br />
            69269 LYON CEDEX 02<br />
            France<br />
            <a href="tel:+33426734000" className="footer-phone">
              +33 (0)4 26 73 40 00
            </a>
          </address>
        </Col>

        {/* Séparateur vertical (desktop) */}
        <Col xs={12} md={1} className="d-none d-md-flex justify-content-center">
          <div className="footer-divider" aria-hidden="true" />
        </Col>

        {/* Liens légaux */}
        <Col xs={12} md={5}>
          <nav aria-label="Liens légaux">
            <ul className="footer-legal-list list-unstyled mb-0">
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <span className="footer-bullet" aria-hidden="true">▶</span>
                  <Link to={link.path} className="footer-legal-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Col>
      </Row>
    </Container>
  </footer>
);

export default Footer;