// ─── Page : pages légales (gabarit) ──────────────────────────────────────────
import React from 'react';
import '../styles/LegalPage.css';
import { useLocation } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';

/** Correspondance chemin → titre */
const PAGE_TITLES: Record<string, string> = {
  '/mentions-legales': 'Mentions légales',
  '/donnees-personnelles': 'Données personnelles',
  '/accessibilite': 'Accessibilité',
  '/cookies': 'Cookies',
};

const LegalPage: React.FC = () => {
  const { pathname } = useLocation();
  const title = PAGE_TITLES[pathname] ?? 'Page légale';
  const { details } = useParams<{ details: string }>();

  return (
    <>
      <Helmet>
        <title>{title} – Trouve ton artisan !</title>
        <meta name="description" content={`${details} du site Trouve ton artisan !`} />
      </Helmet>

      <Container className="legal-page py-5">
        <h1 className="legal-page__title">{details}</h1>
        <p className="legal-page__placeholder">Page en construction.</p>
      </Container>
    </>
  );
};

export default LegalPage;