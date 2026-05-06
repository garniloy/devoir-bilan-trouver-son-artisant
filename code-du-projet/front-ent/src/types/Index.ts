// ─── Types de données ────────────────────────────────────────────────────────

export interface Categorie {
  id: number;
  nom: string;
}

export interface Specialite {
  id: number;
  nom: string;
  id_categorie: number;
  Categorie?: Categorie;
}

export interface Artisan {
  id: number;
  nom: string;
  note: number;
  localisation: string;
  description: string;
  email: string;
  site_web?: string;
  image?: string;
  top_artisan: boolean;
  id_specialite: number;
  Specialite?: Specialite;
}

export interface ContactFormData {
  nom: string;
  email: string;
  objet: string;
  message: string;
}