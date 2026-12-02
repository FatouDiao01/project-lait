import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase configuration missing');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface TransformationRequest {
  reference: string;
  full_name: string;
  farm_name: string | null;
  email: string;
  phone: string;
  product_type: string;
  quantity_liters: number;
  transformation_type: string;
  message: string | null;
  status: string;
  created_at: string;
}

export function generateReference(): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `LT-${code}`;
}

export const PRODUCT_TYPES = [
  'Lait de vache',
  'Lait de chèvre',
  'Lait de brebis',
  'Crème',
  'Autre',
];

export const TRANSFORMATION_TYPES = [
  'Fromage',
  'Yaourt',
  'Beurre',
  'Pasteurisation',
  'Conditionnement',
  'Autre',
];

export const STATUS_LABELS: Record<string, string> = {
  nouvelle: 'Nouvelle demande',
  en_revue: 'En cours d\'étude',
  acceptee: 'Acceptée',
  en_cours: 'Transformation en cours',
  terminee: 'Terminée',
  refusee: 'Refusée',
};

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
