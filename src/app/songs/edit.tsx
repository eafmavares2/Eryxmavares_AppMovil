
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import FormularioCancion from '../../components/SongForm';
import {
  obtenerCanciones,
  actualizarCancion,
  type Cancion,
} from '../../services/canciones';
import { colores } from '../../constants/theme';

const datosIniciales = {
  nombre: '',
  cantante: '',
  disco: '',
  pais: '',
  genero: '',
  anio_lanzamiento: '',
};

export default function EditarCancion() {
  const [canciones, setCanciones] = useState<Cancion[]>([]);
  const [seleccionada, setSeleccionada] = useState<Cancion | null>(null);
  const [datos, setDatos] = useState(datosIniciales);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  async function cargarCanciones() {
    setCargando(true);

    try {
      setCanciones(await obtenerCanciones());
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error ? error.message : 'No se pudieron cargar las canciones.'
      );
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarCanciones();
  }, []);

  function seleccionarCancion(cancion: Cancion) {
    setSeleccionada(cancion);
    setDatos({
      nombre: cancion.nombre,
      cantante: cancion.cantante,
      disco: cancion.disco ?? '',
      pais: cancion.pais ?? '',
      genero: cancion.genero ?? '',
      anio_lanzamiento: cancion.anio_lanzamiento?.toString() ?? '',
    });
  }

  async function guardarCambios() {
    if (!seleccionada) return;

    if (!datos.nombre.trim() || !datos.cantante.trim()) {
      Alert.alert('Campos obligatorios', 'El nombre y el cantante son necesarios.');
      return;
    }

    const anio = datos.anio_lanzamiento.trim();

    if (anio && !/^\d{4}$/.test(anio)) {
      Alert.alert('Año incorrecto', 'Ingresa un año de cuatro cifras.');
      return;
    }

    setGuardando(true);

    try {
      await actualizarCancion(seleccionada.id, {
        nombre: datos.nombre.trim(),
        cantante: datos.cantante.trim(),
        disco: datos.disco.trim() || null,
        pais: datos.pais.trim() || null,
        genero: datos.genero.trim() || null,
        anio_lanzamiento: anio ? Number(anio) : null,
      });

      Alert.alert('Éxito', 'La canción se actualizó correctamente.');
      setSeleccionada(null);
      setDatos(datosIniciales);
      await cargarCanciones();
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error ? error.message : 'No se pudo actualizar la canción.'
      );
    } finally {
      setGuardando(false);
    }
  }

  if (cargando) {
    return (
      <View style={estilos.centrado}>
        <ActivityIndicator size="large" color={colores.principal} />
      </View>
    );
  }

  return (
    <ScrollView style={estilos.contenedor}>
      <View style={estilos.contenido}>
        <Text style={estilos.titulo}>Editar canción</Text>
        <Text style={estilos.subtitulo}>
          Selecciona una canción para modificar sus datos.
        </Text>

        {canciones.map((cancion) => (
          <Pressable
            key={cancion.id}
            style={[
              estilos.opcion,
              seleccionada?.id === cancion.id && estilos.opcionSeleccionada,
            ]}
            onPress={() => seleccionarCancion(cancion)}
          >
            <Text style={estilos.nombre}>{cancion.nombre}</Text>
            <Text style={estilos.detalle}>{cancion.cantante}</Text>
          </Pressable>
        ))}

        {canciones.length === 0 && (
          <Text style={estilos.subtitulo}>No hay canciones para editar.</Text>
        )}

        {seleccionada && (
          <>
            <Text style={estilos.seccion}>Modificar información</Text>

            <FormularioCancion
              datos={datos}
              cambiarDatos={setDatos}
            />

            <Pressable
              style={estilos.boton}
              onPress={guardarCambios}
              disabled={guardando}
            >
              <Text style={estilos.textoBoton}>
                {guardando ? 'Guardando...' : 'Guardar cambios'}
              </Text>
            </Pressable>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 20,
  },
  centrado: {
    flex: 1,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    color: colores.texto,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitulo: {
    color: colores.textoSecundario,
    marginBottom: 20,
  },
  opcion: {
    backgroundColor: colores.tarjeta,
    borderColor: colores.borde,
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  opcionSeleccionada: {
    borderColor: colores.principal,
  },
  nombre: {
    color: colores.texto,
    fontWeight: 'bold',
    fontSize: 16,
  },
  detalle: {
    color: colores.textoSecundario,
    marginTop: 5,
  },
  seccion: {
    color: colores.principal,
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 15,
  },
  boton: {
    backgroundColor: colores.principal,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
