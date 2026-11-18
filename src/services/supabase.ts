
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const URL_SUPABASE = process.env.EXPO_PUBLIC_SUPABASE_URL;
const CLAVE_SUPABASE = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!URL_SUPABASE || !CLAVE_SUPABASE) {
  throw new Error('Faltan las variables de conexión de Supabase en el archivo .env');
}

export const supabase = createClient(
  URL_SUPABASE,
  CLAVE_SUPABASE,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  }
);
