// ─── Composant : carte artisan ───────────────────────────────────────────────
import React from 'react';
import { useNavigate } from 'react-router-dom';
import StarRating from './StarRating';
import type { Artisan } from '../types/Index';
import '../styles/ArtisanCard.css'
interface ArtisanCardProps {
  artisan: Artisan;
}

const ArtisanCard: React.FC<ArtisanCardProps> = ({ artisan }) => {
  const navigate = useNavigate();

  const handleClick = () => {navigate(`/artisan/${artisan.id}`)};

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') handleClick();
  };

  return (
    <article
      className="artisan-card"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Voir la fiche de ${artisan.nom}`}
    >
      {/* En-tête spécialité */}
      <div className="artisan-card__header">
        <span>{artisan.Specialite?.nom ?? 'Spécialité'}</span>
      </div>

      {/* Corps */}
      <div className="artisan-card__body">
        <p className="artisan-card__name">{artisan.nom}</p>
        <StarRating note={artisan.note} size={18} showValue={false} />
      </div>

      {/* Pied localisation */}
      <div className="artisan-card__footer">
        <span>{artisan.localisation}</span>
      </div>
    </article>
  );
};

export default ArtisanCard;