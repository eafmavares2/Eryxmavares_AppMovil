
import * as SecureStore from 'expo-secure-store';

const API_URL =
  process.env.EXPO_PUBLIC_API_URL || 'http://192.168.100.7:8000/api';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

interface Tokens {
  access: string;
  refresh?: string;
}

async function obtenerDatos<T>(respuesta: Response): Promise<T> {
  const texto = await respuesta.text();
  let datos: any = null;

  if (texto) {
    try {
      datos = JSON.parse(texto);
    } catch {
      datos = texto;
    }
  }

  if (!respuesta.ok) {
    const detalles = datos?.detalles;

    let mensajeDetalles = '';

    if (detalles && typeof detalles === 'object') {
      mensajeDetalles = Object.entries(detalles)
        .map(([campo, mensajes]) => {
          const textoMensaje = Array.isArray(mensajes)
            ? mensajes.join(', ')
            : String(mensajes);

          return `${campo}: ${textoMensaje}`;
        })
        .join('\n');
    }

    const mensaje =
      mensajeDetalles ||
      datos?.mensaje ||
      datos?.detail ||
      'Ocurrió un error al comunicarse con el servidor.';

    throw new Error(mensaje);
  }

  return datos as T;
}

export async function guardarTokens(tokens: Tokens) {
  await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, tokens.access);

  if (tokens.refresh) {
    await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, tokens.refresh);
  }
}

export async function obtenerAccessToken() {
  return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
}

export async function eliminarTokens() {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
}

async function refrescarToken(): Promise<boolean> {
  const refresh = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);

  if (!refresh) {
    await eliminarTokens();
    return false;
  }

  try {
    const respuesta = await fetch(
      `${API_URL}/cuentas/token/refrescar/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ refresh }),
      }
    );

    const tokens = await obtenerDatos<Tokens>(respuesta);

    await guardarTokens(tokens);

    return true;
  } catch {
    await eliminarTokens();
    return false;
  }
}

export async function solicitarAPI<T>(
  ruta: string,
  opciones: RequestInit = {},
  requiereAutenticacion = true
): Promise<T> {
  const ejecutarSolicitud = async (token?: string | null) => {
    const headers = new Headers(opciones.headers);

    headers.set('Accept', 'application/json');

    if (opciones.body) {
      headers.set('Content-Type', 'application/json');
    }

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    return fetch(`${API_URL}${ruta}`, {
      ...opciones,
      headers,
    });
  };

  let token = requiereAutenticacion
    ? await obtenerAccessToken()
    : null;

  let respuesta = await ejecutarSolicitud(token);

  if (respuesta.status === 401 && requiereAutenticacion) {
    const renovado = await refrescarToken();

    if (!renovado) {
      throw new Error('Tu sesión ha expirado. Inicia sesión nuevamente.');
    }

    token = await obtenerAccessToken();
    respuesta = await ejecutarSolicitud(token);
  }

  return obtenerDatos<T>(respuesta);
}
