// ─── Page : fiche artisan ────────────────────────────────────────────────────
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { getArtisanById } from '../service/Api';
import StarRating from '../components/StarRating';
import ContactForm from '../components/ContactFoem';
import type { Artisan } from '../types/Index';
import '../styles/ArtisanDetail.css'
const ArtisanDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [artisan, setArtisan] = useState<Artisan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getArtisanById(Number(id))
      .then(setArtisan)
      .catch(() => setError("Impossible de charger la fiche de l'artisan."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <p role="status" aria-live="polite">Chargement…</p>
      </Container>
    );
  }

  if (error || !artisan) {
    return (
      <Container className="py-5 text-center">
        <p role="alert" className="text-danger">
          {error ?? 'Artisan introuvable.'}
        </p>
      </Container>
    );
  }

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>{artisan.nom} – Trouve ton artisan !</title>
        <meta
          name="description"
          content={`Fiche de ${artisan.nom}, artisan spécialisé en ${artisan.Specialite?.nom ?? 'artisanat'} à ${artisan.localisation}. Contactez-le directement.`}
        />
      </Helmet>

      {/* ── Hero : image + nom ── */}
      <div
        className="artisan-hero"
        role="img"
        aria-label={`Photo ou logo de ${artisan.nom}`}
        style={
          artisan.image
            ? { backgroundImage: `url(${artisan.image})` }
            : undefined
        }
      >
        {/* Emplacement image : si artisan.image est null, fond par défaut */}
        <div className="artisan-hero__overlay">
          <Container>
            <div className="artisan-hero__name-card">
              <h1 className="artisan-hero__name">{artisan.nom}</h1>
            </div>
          </Container>
        </div>
      </div>

      {/* ── Infos principales ── */}
      <section className="artisan-info" aria-label="Informations sur l'artisan">
        <Container>
          {/* Étoiles */}
          <div className="d-flex justify-content-center my-4">
            <StarRating note={artisan.note} size={32} />
          </div>

          {/* Spécialité | Localisation */}
          <Row className="artisan-meta justify-content-center">
            <Col xs={12} md={5} className="text-center artisan-meta__col">
              <h2 className="artisan-meta__label">La spécialité</h2>
              <p className="artisan-meta__value">{artisan.Specialite?.nom ?? '—'}</p>
            </Col>
            <Col xs={12} md={1} className="d-none d-md-flex justify-content-center">
              <div className="artisan-meta__divider" aria-hidden="true" />
            </Col>
            <Col xs={12} md={5} className="text-center artisan-meta__col">
              <h2 className="artisan-meta__label">La localisation</h2>
              <p className="artisan-meta__value">{artisan.localisation}</p>
            </Col>
          </Row>

          {/* À propos */}
          {artisan.description && (
            <div className="artisan-about">
              <h3 className="artisan-about__title">A propos&nbsp;:</h3>
              <p className="artisan-about__text">{artisan.description}</p>
            </div>
          )}

          {/* Site web */}
          {artisan.site_web && (
            <p className="text-center my-3">
              <a
                href={artisan.site_web}
                target="_blank"
                rel="noopener noreferrer"
                className="artisan-website-link"
                aria-label={`Site web de ${artisan.nom} (ouvre un nouvel onglet)`}
              >
                🌐 Visiter le site web
              </a>
            </p>
          )}
        </Container>
      </section>

      {/* ── Formulaire de contact ── */}
      <section className="artisan-contact" aria-labelledby="contact-title">
        <Container>
          <h2 id="contact-title" className="artisan-contact__title">
            Me contacter
          </h2>
          <ContactForm artisanEmail={artisan.email} artisanNom={artisan.nom} />
        </Container>
      </section>
    </>
  );
};

export default ArtisanDetail;