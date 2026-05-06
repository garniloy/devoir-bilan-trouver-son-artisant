// ─── Page : 404 ──────────────────────────────────────────────────────────────
import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';

const NotFound: React.FC = () => (
  <>
    <Helmet>
      <title>Page introuvable – Trouve ton artisan !</title>
    </Helmet>
    <Container className="py-5 text-center">
      <h1 style={{ fontSize: '4rem', fontWeight: 700 }}>404</h1>
      <p className="lead">Cette page n'existe pas.</p>
      <Link to="/" className="btn-primary-custom mt-3 d-inline-block">
        Retour à l'accueil
      </Link>
    </Container>
  </>
);

export default NotFound;