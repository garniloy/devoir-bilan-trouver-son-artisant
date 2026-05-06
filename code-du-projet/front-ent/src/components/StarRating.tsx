// ─── Composant : affichage des étoiles ───────────────────────────────────────
import React from 'react';
import '../styles/StarRating.css'
interface StarRatingProps {
  /** Note sur 5 */
  note: number;
  /** Taille des étoiles (px) */
  size?: number;
  /** Afficher la valeur numérique */
  showValue?: boolean;
}

const StarRating: React.FC<StarRatingProps> = ({
  note,
  size = 20,
  showValue = true,
}) => {
  const MAX = 5;
  const filled = Math.round(note);

  return (
    <div
      className="d-flex align-items-center gap-1"
      aria-label={`Note : ${note} étoiles sur 5`}
      role="img"
    >
      {/* Emplacement pour les icônes étoiles — remplacez les spans par vos <img> */}
      {Array.from({ length: MAX }).map((_, i) => (
        <span
          key={i}
          className={`star-icon ${i < filled ? 'star-filled' : 'star-empty'}`}
          style={{ fontSize: size, width: size, height: size, display: 'inline-block' }}
          aria-hidden="true"
        >
          {/* ☆ / ★ servent de repère visuel jusqu'à vos fichiers d'icônes */}
          {i < filled ? '★' : '☆'}
        </span>
      ))}
      {showValue && (
        <small className="text-muted ms-1" style={{ fontSize: size * 0.65 }}>
          {note.toFixed(1)}
        </small>
      )}
    </div>
  );
};

export default StarRating;