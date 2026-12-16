
// Importa el polyfill para permitir que React Native utilice correctamente las funciones URL.
import 'react-native-url-polyfill/auto';

// Importa createClient para establecer la conexión con Supabase.
import { createClient } from '@supabase/supabase-js';

// Obtiene la URL del proyecto Supabase desde las variables de entorno del archivo .env.
const URL_SUPABASE = process.env.EXPO_PUBLIC_SUPABASE_URL;

// Obtiene la clave pública de acceso a Supabase desde el archivo .env.
const CLAVE_SUPABASE = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Verifica que las variables de conexión estén configuradas correctamente.
if (!URL_SUPABASE || !CLAVE_SUPABASE) {

  // Si falta alguna variable, detiene la ejecución y muestra un error.
  throw new Error('Faltan las variables de conexión de Supabase en el archivo .env');
}

// Crea y exporta el cliente de Supabase para utilizarlo en toda la aplicación.
export const supabase = createClient(
  URL_SUPABASE,
  CLAVE_SUPABASE,
  {

    // Configura el comportamiento de autenticación de Supabase.
    auth: {

      // No guarda sesiones de usuario de forma persistente.
      persistSession: false,

      // Desactiva la renovación automática de tokens.
      autoRefreshToken: false,

      // Desactiva la detección de sesiones mediante enlaces URL.
      detectSessionInUrl: false,
    },
  }
);
