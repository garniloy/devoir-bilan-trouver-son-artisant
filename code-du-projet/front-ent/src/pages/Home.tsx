// ─── Page : Accueil ───────────────────────────────────────────────────────────
import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { getTopArtisans } from '../service/Api';
import ArtisanCard from '../components/ArtisanCard'
import type { Artisan } from '../types/Index';
import '../styles/Home.css'

/* Étapes du fonctionnement */
const ETAPES = [
  { num: '1', texte: "Choisir la catégorie d'artisanat dans le menu" },
  { num: '2', texte: 'Choisir un artisan' },
  { num: '3', texte: 'Le contacter via le formulaire de contact' },
  { num: '4', texte: 'Une réponse sera apportée sous 48h' },
];

const Home: React.FC = () => {
  const [topArtisans, setTopArtisans] = useState<Artisan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getTopArtisans()
      .then(setTopArtisans)
      .catch(() => setError('Impossible de charger les artisans du moment.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Trouve ton artisan ! – Région Auvergne-Rhône-Alpes</title>
        <meta
          name="description"
          content="Trouvez l'artisan de la région Auvergne-Rhône-Alpes dont vous avez besoin : bâtiment, services, fabrication, alimentation. Contactez-les en quelques clics."
        />
      </Helmet>

      {/* ── Section : Comment trouver mon artisan ? ── */}
      <section className="how-it-works" aria-labelledby="how-title">
        <Container>
          <div className="how-it-works__card">
            <h1 id="how-title" className="how-it-works__title">
              Comment trouver mon artisan&nbsp;?
            </h1>
          </div>

          <div className="how-it-works__steps">
            <Row className="g-3 g-lg-4">
              {ETAPES.map((e) => (
                <Col xs={12} sm={6} key={e.num}>
                  <div className="step-item">
                    <span className="step-number" aria-hidden="true">{e.num}</span>
                    <p className="step-text">{e.texte}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </section>

      {/* ── Section : Top 3 artisans du mois ── */}
      <section className="top-artisans" aria-labelledby="top-title">
        <Container>
          <h2 id="top-title" className="top-artisans__title">
            Top 3 des artisans du mois
          </h2>

          {loading && (
            <p className="text-center" role="status" aria-live="polite">
              Chargement…
            </p>
          )}

          {error && (
            <p className="text-center text-danger" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && topArtisans.length === 0 && (
            <p className="text-center text-muted">
              Aucun artisan du mois à afficher.
            </p>
          )}

          {!loading && !error && topArtisans.length > 0 && (
            <Row className="g-4 justify-content-center">
              {topArtisans.slice(0, 3).map((artisan) => (
                <Col xs={12} sm={6} lg={4} key={artisan.id}>
                  <ArtisanCard artisan={artisan} />
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>
    </>
  );
};

export default Home;