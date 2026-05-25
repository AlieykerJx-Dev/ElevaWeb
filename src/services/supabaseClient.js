import { createClient } from '@supabase/supabase-js';

/**
 * Lectura segura de variables Vite (import.meta.env).
 * En Netlify: variables de entorno con prefijo VITE_ (no como secret).
 */
function readViteEnv(key) {
  const raw = import.meta.env[key];
  return typeof raw === 'string' ? raw.trim() : '';
}

export const supabaseUrl = readViteEnv('VITE_SUPABASE_URL');
export const supabaseAnonKey = readViteEnv('VITE_SUPABASE_ANON_KEY');

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured && import.meta.env.DEV) {
  console.warn(
    '[Supabase] Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env',
  );
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder',
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  },
);
