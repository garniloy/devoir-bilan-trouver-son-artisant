// ─── Page : liste des artisans par catégorie ─────────────────────────────────
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { getArtisansByCategorieNom } from '../service/Api';
import ArtisanCard from '../components/ArtisanCard';
import type { Artisan } from '../types/Index';
import '../styles/ArtisanList.css'

const ArtisanList: React.FC = () => {
  const { categorieNom } = useParams<{ categorieNom: string }>();
  const decoded = decodeURIComponent(categorieNom ?? '');

  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cat_rang = {Bâtiment : [5,6,7,8],
    Services : [13,14,15,16],
    Fabrication : [9,10,11,12],
    Alimentation : [1,2,3,4]
  }
  
  useEffect(() => {
    if (!decoded) return;
    setLoading(true);
    setError(null);
    getArtisansByCategorieNom(decoded === 'Bâtiment'?cat_rang.Bâtiment:decoded === 'Services'?cat_rang.Services:decoded === 'Fabrication'?cat_rang.Fabrication:cat_rang.Alimentation)
      .then(setArtisans)
      .catch(() => setError('Impossible de charger les artisans.'))
      .finally(() => setLoading(false));
  }, [decoded]);

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>{decoded} – Trouve ton artisan !</title>
        <meta
          name="description"
          content={`Découvrez les artisans de la catégorie ${decoded} en Auvergne-Rhône-Alpes.`}
        />
      </Helmet>

      {/* Titre de la catégorie */}
      <section className="list-hero" aria-label={`Catégorie ${decoded}`}>
        <Container>
          <div className="list-hero__card">
            <h1 className="list-hero__title">{decoded}</h1>
          </div>
        </Container>
      </section>

      {/* Grille d'artisans */}
      <section className="artisan-grid" aria-label="Liste des artisans">
        <Container>
          {loading && (
            <p className="text-center mt-5" role="status" aria-live="polite">
              Chargement…
            </p>
          )}

          {error && (
            <p className="text-center text-danger mt-5" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && artisans.length === 0 && (
            <p className="text-center text-muted mt-5">
              Aucun artisan trouvé dans cette catégorie.
            </p>
          )}

          {!loading && !error && artisans.length > 0 && (
            <Row className="g-4">
              {artisans.map((artisan) => (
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

export default ArtisanList;