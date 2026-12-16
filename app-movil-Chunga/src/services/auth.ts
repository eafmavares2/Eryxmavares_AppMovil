
import { solicitarAPI, guardarTokens, eliminarTokens } from './api';

export interface Usuario {
  id: number;
  username: string;
  email: string;
}

interface DatosRegistro {
  username: string;
  email: string;
  password: string;
}

interface DatosLogin {
  username: string;
  password: string;
}

interface RespuestaLogin {
  access: string;
  refresh: string;
}

export async function registrarUsuario(
  datos: DatosRegistro
): Promise<Usuario> {
  return solicitarAPI<Usuario>(
    '/cuentas/registro/',
    {
      method: 'POST',
      body: JSON.stringify(datos),
    },
    false
  );
}

export async function iniciarSesion(
  datos: DatosLogin
): Promise<void> {
  const tokens = await solicitarAPI<RespuestaLogin>(
    '/cuentas/token/',
    {
      method: 'POST',
      body: JSON.stringify(datos),
    },
    false
  );

  await guardarTokens(tokens);
}

export async function cerrarSesion(): Promise<void> {
  await eliminarTokens();
}
