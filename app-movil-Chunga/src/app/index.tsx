import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import { router } from 'expo-router';
import { colores } from '../constants/theme';
import { cerrarSesion } from '../services/auth';

export default function Inicio() {
  const opciones = [
    {
      titulo: 'Crear canción',
      descripcion: 'Registrar una nueva canción',
      icono: '＋',
      ruta: '/songs/create',
    },
    {
      titulo: 'Ver canciones',
      descripcion: 'Consultar tu biblioteca musical',
      icono: '♫',
      ruta: '/songs/list',
    },
    {
      titulo: 'Editar canción',
      descripcion: 'Modificar canciones registradas',
      icono: '✎',
      ruta: '/songs/edit',
    },
    {
      titulo: 'Eliminar canción',
      descripcion: 'Eliminar canciones de tu biblioteca',
      icono: '⌫',
      ruta: '/songs/delete',
    },
  ];

  const salir = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro de que deseas salir de tu cuenta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Cerrar sesión',
          style: 'destructive',
          onPress: async () => {
            try {
              await cerrarSesion();
              router.replace('/login' as any);
            } catch {
              Alert.alert(
                'Error',
                'No se pudo cerrar la sesión. Inténtalo nuevamente.',
              );
            }
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      style={estilos.contenedor}
      contentContainerStyle={estilos.contenido}
    >
      <View style={estilos.barraSuperior}>
        <Text style={estilos.etiqueta}>B MÚSICA</Text>

        <Pressable
          style={({ pressed }) => [
            estilos.botonSalir,
            pressed && { opacity: 0.7 },
          ]}
          onPress={salir}
        >
          <Text style={estilos.textoSalir}>Cerrar sesión</Text>
        </Pressable>
      </View>

      <View style={estilos.encabezado}>
        <Text style={estilos.iconoMusica}>♫</Text>

        <Text style={estilos.titulo}>MI BIBLIOTECA</Text>

        <Text style={estilos.subtitulo}>
          Tu música, organizada en un solo lugar.
        </Text>
      </View>

      <Text style={estilos.tituloSeccion}>
        Administrar canciones
      </Text>

      {opciones.map((opcion) => (
        <Pressable
          key={opcion.ruta}
          style={({ pressed }) => [
            estilos.tarjeta,
            pressed && { opacity: 0.7 },
          ]}
          onPress={() => router.push(opcion.ruta as any)}
        >
          <View style={estilos.iconoContenedor}>
            <Text style={estilos.icono}>{opcion.icono}</Text>
          </View>

          <View style={estilos.informacion}>
            <Text style={estilos.nombre}>{opcion.titulo}</Text>

            <Text style={estilos.descripcion}>
              {opcion.descripcion}
            </Text>
          </View>

          <Text style={estilos.flecha}>›</Text>
        </Pressable>
      ))}

      <Text style={estilos.pie}>
        Organiza tu música favorita
      </Text>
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
  barraSuperior: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  etiqueta: {
    color: colores.principal,
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  botonSalir: {
    backgroundColor: colores.tarjeta,
    borderWidth: 1,
    borderColor: colores.borde,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  textoSalir: {
    color: colores.peligro,
    fontSize: 13,
    fontWeight: 'bold',
  },
  encabezado: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 45,
  },
  iconoMusica: {
    color: colores.principal,
    fontSize: 65,
    marginBottom: 10,
  },
  titulo: {
    color: colores.texto,
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: colores.textoSecundario,
    marginTop: 10,
    fontSize: 14,
  },
  tituloSeccion: {
    color: colores.texto,
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  tarjeta: {
    backgroundColor: colores.tarjeta,
    padding: 17,
    borderRadius: 14,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colores.borde,
  },
  iconoContenedor: {
    backgroundColor: '#26382C',
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icono: {
    color: colores.principal,
    fontSize: 27,
  },
  informacion: {
    flex: 1,
    marginLeft: 14,
  },
  nombre: {
    color: colores.texto,
    fontSize: 16,
    fontWeight: 'bold',
  },
  descripcion: {
    color: colores.textoSecundario,
    fontSize: 12,
    marginTop: 5,
  },
  flecha: {
    color: colores.principal,
    fontSize: 27,
  },
  pie: {
    textAlign: 'center',
    color: colores.textoSecundario,
    marginTop: 25,
    marginBottom: 30,
  },
});