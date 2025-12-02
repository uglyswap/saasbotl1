export interface CadastreProprietaire {
  id?: string;
  denomination: string;
  adresse: string;
  code_postal?: string;
  ville?: string;
  type: 'personne_physique' | 'personne_morale';
  siren?: string;
}

export interface CadastreEntreprise {
  siren: string;
  denomination: string;
  forme_juridique?: string;
  capital?: string;
  adresse_siege?: string;
}

export interface CadastrePropriete {
  id?: string;
  adresse: string;
  code_postal: string;
  ville: string;
  section?: string;
  numero_parcelle?: string;
  surface?: number;
  nature?: string;
}

export interface CadastreResult {
  proprietaire: CadastreProprietaire;
  entreprise?: CadastreEntreprise;
  proprietes: CadastrePropriete[];
  nombre_adresses: number;
  nombre_lots: number;
}

export interface CadastreApiResponse {
  success: boolean;
  query: any;
  resultats: CadastreResult[];
  total_proprietaires: number;
  total_lots: number;
}

export interface SearchQuery {
  adresse?: string;
  code_postal?: string;
  departement?: string;
  siren?: string;
  denomination?: string;
  limit?: number;
}

export interface UserProfile {
  id: string;
  email: string;
  credits: number;
  subscription_tier: 'free' | 'pro' | 'enterprise';
  created_at: string;
  updated_at: string;
}

export interface SearchHistory {
  id: string;
  user_id: string;
  search_type: 'text' | 'map';
  query_data: any;
  results_count: number;
  credits_used: number;
  created_at: string;
}
