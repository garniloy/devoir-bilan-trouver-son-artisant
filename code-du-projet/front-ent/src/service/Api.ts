// ─── Service API ─────────────────────────────────────────────────────────────
import axios from 'axios';
import type { Artisan, Categorie, Specialite } from '../types/Index';

const API_BASE = 'https://backend-du-site-trouver-son-aetisan.onrender.com/api';

const api = axios.create({ baseURL: API_BASE });

// ── Artisans ──────────────────────────────────────────────────────────────────

/** Récupère tous les artisans (avec leur spécialité) */
export const getAllArtisans = async (): Promise<Artisan[]> => {
  const { data } = await api.get<Artisan[]>('/artisans');
  return data;
};

/** Récupère un artisan par son identifiant */
export const getArtisanById = async (id: number): Promise<Artisan> => {
  const { data } = await api.get<Artisan>(`/artisans/${id}`);
  return data;
};

/** Récupère les artisans du top (top_artisan === true) */
export const getTopArtisans = async (): Promise<Artisan[]> => {
  const artisans = await getAllArtisans();
  return artisans.filter((a) => a.top_artisan);
};

/** Filtre les artisans par nom (recherche) */
export const searchArtisans = async (): Promise<Artisan[]> => {
  const artisans = await getAllArtisans();
  
  return artisans;
};

// ── Catégories & spécialités ──────────────────────────────────────────────────

/** Récupère toutes les catégories */
export const getAllCategories = async (): Promise<Categorie[]> => {
  const { data } = await api.get<Categorie[]>('/categories');
  return data;
};

/** Récupère toutes les spécialités */
export const getAllSpecialites = async (): Promise<Specialite[]> => {
  const { data } = await api.get<Specialite[]>('/specialites');
  return data;
};

/** Filtre les artisans par id de catégorie */
export const getArtisansByCategorie = async (
  cat_rang :number[]
): Promise<Artisan[]> => {
  const artisans = await getAllArtisans();
  return artisans.filter((a) => cat_rang.includes(a.id_specialite ));
};

/** Filtre les artisans par nom de catégorie */
export const getArtisansByCategorieNom = async (
  cat_rang :number[]
): Promise<Artisan[]> => {
  const artisans = await getAllArtisans();
  return artisans.filter((a) => cat_rang.includes(a.id_specialite ));
};