// ─── Composant : barre de recherche avec résultats live ──────────────────────
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchArtisans } from '../service/Api';
import type { Artisan } from '../types/Index';
import '../styles/SearchBar.css'
const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [mydata, setMyData] = useState<Artisan[]>([])
  const [results, setResults] = useState<Artisan[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  /* Fermer le dropdown si clic extérieur */
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  /* Recherche avec debounce */
  useEffect(() => {
    if (mydata.length === 0) {
        const getArtisant = async()=>{
            setMyData(await searchArtisans());
        }
        getArtisant();
    }
    if (query.trim().length < 1) {
      setResults([]);
      setOpen(false);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const q = query.toLowerCase();
        const toDisplay = mydata.filter((a) => a.nom.toLowerCase().includes(q))
        setResults(toDisplay);
        setOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const handleBlur = ()=>{
    setQuery('');
    setResults([]);
    setOpen(false);
  }



  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div ref={wrapperRef} className="search-wrapper position-relative" role="search">
      <div className="search-input-group">
        {/* Emplacement icône loupe — remplacez par votre <img src="loupe.svg"> */}
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          type="search"
          className="search-input"
          placeholder="Recherchez votre artisan"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={()=>{handleBlur()}}
          aria-label="Rechercher un artisan"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-haspopup="listbox"
          autoComplete="off"
        />
        {loading && <span className="search-spinner" aria-hidden="true">⟳</span>}
      </div>

      {/* Dropdown résultats */}
      {open && (
        <ul
          className="search-results"
          role="listbox"
          aria-label="Résultats de recherche"
        >
          {results.length === 0 ? (
            <li className="search-results__empty" role="option" aria-disabled>
              Aucun artisan trouvé.
            </li>
          ) : (
            results.map((artisan) => (
              <li
                key={artisan.id}
                className="search-results__item"
                role="option"
                tabIndex={0}
                onMouseDown={() => {
                navigate(`/artisan/${artisan.id}`);
                }}
                
                aria-label={`${artisan.nom} — ${artisan.Specialite?.nom ?? ''} à ${artisan.localisation}`}
              >
                <span className="search-results__name">{artisan.nom}</span>
                <span className="search-results__meta">
                  {artisan.Specialite?.nom} · {artisan.localisation}
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;