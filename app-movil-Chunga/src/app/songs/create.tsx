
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
  KeyboardAvoidingView,
} from 'react-native';
import * as Haptics from 'expo-haptics';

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

async function vibrarExito() {
  if (Platform.OS === 'web') return;

  try {
    await Haptics.impactAsync(
      Haptics.ImpactFeedbackStyle.Heavy
    );
  } catch (error) {
    console.log('No se pudo ejecutar la vibración:', error);
  }
}

async function vibrarError() {
  if (Platform.OS === 'web') return;

  try {
    await Haptics.notificationAsync(
      Haptics.NotificationFeedbackType.Error
    );
  } catch (error) {
    console.log('No se pudo ejecutar la vibración:', error);
  }
}

export default function CrearCancion() {
  const [datos, setDatos] = useState(datosIniciales);
  const [cargando, setCargando] = useState(false);

  async function guardarCancion() {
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
      const resultado = await crearCancion({
        nombre: datos.nombre.trim(),
        cantante: datos.cantante.trim(),
        disco: datos.disco.trim() || null,
        pais: datos.pais.trim() || null,
        genero: datos.genero.trim() || null,
        anio_lanzamiento: anio ? Number(anio) : null,
      });

      console.log('CANCIÓN GUARDADA:', resultado);

      await vibrarExito();

      setDatos(datosIniciales);

      mostrarMensaje(
        'Éxito',
        'La canción se registró correctamente.'
      );

      router.replace('/songs/list');
    } catch (error) {
      console.log('ERROR AL GUARDAR:', error);

      await vibrarError();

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
    <KeyboardAvoidingView
      style={estilos.teclado}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={estilos.contenedor}
        contentContainerStyle={estilos.contenedorDesplazable}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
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
            onPress={guardarCancion}
            disabled={cargando}
          >
            <Text style={estilos.textoBoton}>
              {cargando ? 'Guardando...' : 'Guardar canción'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  teclado: {
    flex: 1,
  },
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenedorDesplazable: {
    flexGrow: 1,
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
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
