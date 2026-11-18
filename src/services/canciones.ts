
import { supabase } from './supabase';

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

export async function obtenerCanciones() {
  const { data, error } = await supabase
    .from('canciones')
    .select('*')
    .order('fecha_creacion', { ascending: false });

  if (error) throw error;

  return data as Cancion[];
}

export async function crearCancion(datos: DatosCancion) {
  const { data, error } = await supabase
    .from('canciones')
    .insert(datos)
    .select()
    .single();

  if (error) throw error;

  return data as Cancion;
}

export async function actualizarCancion(
  id: string,
  datos: DatosCancion
) {
  const { data, error } = await supabase
    .from('canciones')
    .update({
      ...datos,
      fecha_actualizacion: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  return data as Cancion;
}

export async function eliminarCancion(id: string) {
  const { error } = await supabase
    .from('canciones')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
