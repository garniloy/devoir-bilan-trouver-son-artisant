// ─── Hook : chargement des catégories ────────────────────────────────────────
import { useState, useEffect } from 'react';
import type { Categorie } from '../types/Index';
import { getAllCategories } from '../service/Api';

interface UseCategories {
  categories: Categorie[];
  loading: boolean;
  error: string | null;
}

export const useCategories = (): UseCategories => {
  const [categories, setCategories] = useState<Categorie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllCategories()
      .then(setCategories)
      .catch(() => setError('Impossible de charger les catégories.'))
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, error };
};