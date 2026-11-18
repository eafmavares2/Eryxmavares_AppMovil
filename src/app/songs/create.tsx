
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import FormularioCancion from '../../components/SongForm';
import { colores } from '../../constants/theme';
import { crearCancion } from '../../services/canciones';

const datosIniciales = {
  nombre: '',
  cantante: '',
  disco: '',
  pais: '',
  genero: '',
  anio_lanzamiento: '',
};

function mostrarMensaje(titulo: string, mensaje: string) {
  if (Platform.OS === 'web') {
    alert(`${titulo}\n${mensaje}`);
  } else {
    Alert.alert(titulo, mensaje);
  }
}

export default function CrearCancion() {
  const [datos, setDatos] = useState(datosIniciales);
  const [cargando, setCargando] = useState(false);

  async function guardarCancion() {
    console.log('1. INICIANDO GUARDADO');

    if (!datos.nombre.trim() || !datos.cantante.trim()) {
      mostrarMensaje(
        'Campos obligatorios',
        'Ingresa el nombre de la canción y el cantante.'
      );
      return;
    }

    const anio = datos.anio_lanzamiento.trim();

    if (anio && !/^\d{4}$/.test(anio)) {
      mostrarMensaje(
        'Año incorrecto',
        'Ingresa un año de cuatro cifras.'
      );
      return;
    }

    setCargando(true);

    try {
      console.log('2. DATOS VALIDADOS');
      console.log('3. ENVIANDO A SUPABASE');

      const resultado = await crearCancion({
        nombre: datos.nombre.trim(),
        cantante: datos.cantante.trim(),
        disco: datos.disco.trim() || null,
        pais: datos.pais.trim() || null,
        genero: datos.genero.trim() || null,
        anio_lanzamiento: anio ? Number(anio) : null,
      });

      console.log('4. CANCIÓN GUARDADA:', resultado);

      mostrarMensaje(
        'Éxito',
        'La canción se registró correctamente.'
      );

      setDatos(datosIniciales);
      router.replace('/songs/list');

    } catch (error) {
      console.log('ERROR AL GUARDAR:', error);

      mostrarMensaje(
        'Error al guardar',
        error instanceof Error
          ? error.message
          : 'No se pudo registrar la canción.'
      );

    } finally {
      setCargando(false);
    }
  }

  return (
    <ScrollView style={estilos.contenedor}>
      <View style={estilos.contenido}>
        <Text style={estilos.titulo}>
          Nueva canción
        </Text>

        <Text style={estilos.subtitulo}>
          Completa los datos para agregar una canción a tu biblioteca.
        </Text>

        <FormularioCancion
          datos={datos}
          cambiarDatos={setDatos}
        />

        <Pressable
          style={[
            estilos.boton,
            cargando && estilos.deshabilitado,
          ]}
          onPress={() => {
            console.log('EL BOTÓN FUE PRESIONADO');
            guardarCancion();
          }}
          disabled={cargando}
        >
          <Text style={estilos.textoBoton}>
            {cargando ? 'Guardando...' : 'Guardar canción'}
          </Text>
        </Pressable>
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
  titulo: {
    color: colores.texto,
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitulo: {
    color: colores.textoSecundario,
    marginBottom: 25,
  },
  boton: {
    backgroundColor: colores.principal,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  deshabilitado: {
    opacity: 0.5,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
