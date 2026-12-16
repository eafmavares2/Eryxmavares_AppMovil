
import { solicitarAPI } from './api';

export interface Cancion {
  id: string;
  nombre: string;
  cantante: string;
  disco: string | null;
  pais: string | null;
  genero: string | null;
  anio_lanzamiento: number | null;
  fecha_creacion: string;
  fecha_actualizacion: string;
}

export interface DatosCancion {
  nombre: string;
  cantante: string;
  disco: string | null;
  pais: string | null;
  genero: string | null;
  anio_lanzamiento: number | null;
}

interface RespuestaPaginada {
  count: number;
  next: string | null;
  previous: string | null;
  results: Cancion[];
}

export async function obtenerCanciones(): Promise<Cancion[]> {
  let pagina = 1;
  let hayMasPaginas = true;
  const canciones: Cancion[] = [];

  while (hayMasPaginas) {
    const respuesta = await solicitarAPI<RespuestaPaginada>(
      `/canciones/?page=${pagina}`
    );

    canciones.push(...respuesta.results);

    hayMasPaginas = respuesta.next !== null;
    pagina++;
  }

  return canciones;
}

export async function crearCancion(
  datos: DatosCancion
): Promise<Cancion> {
  return solicitarAPI<Cancion>(
    '/canciones/',
    {
      method: 'POST',
      body: JSON.stringify(datos),
    }
  );
}

export async function actualizarCancion(
  id: string,
  datos: DatosCancion
): Promise<Cancion> {
  return solicitarAPI<Cancion>(
    `/canciones/${id}/`,
    {
      method: 'PATCH',
      body: JSON.stringify(datos),
    }
  );
}

export async function eliminarCancion(id: string): Promise<void> {
  await solicitarAPI<void>(
    `/canciones/${id}/`,
    {
      method: 'DELETE',
    }
  );
}
