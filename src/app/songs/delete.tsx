
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import {
    eliminarCancion,
    obtenerCanciones,
    type Cancion,
} from '../../services/canciones';

import { colores } from '../../constants/theme';

export default function EliminarCancion() {
  const [canciones, setCanciones] = useState<Cancion[]>([]);
  const [cargando, setCargando] = useState(true);

  const cargarCanciones = useCallback(async () => {
    setCargando(true);

    try {
      const resultado = await obtenerCanciones();
      setCanciones(resultado);
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error ? error.message : 'No se pudieron cargar las canciones.'
      );
    } finally {
      setCargando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargarCanciones();
    }, [cargarCanciones])
  );

  function confirmarEliminacion(cancion: Cancion) {
    Alert.alert(
      'Eliminar canción',
      `¿Estás seguro de que deseas eliminar "${cancion.nombre}"?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await eliminarCancion(cancion.id);

              Alert.alert('Éxito', 'La canción fue eliminada.');
              await cargarCanciones();
            } catch (error) {
              Alert.alert(
                'Error',
                error instanceof Error
                  ? error.message
                  : 'No se pudo eliminar la canción.'
              );
            }
          },
        },
      ]
    );
  }

  if (cargando) {
    return (
      <View style={estilos.centrado}>
        <ActivityIndicator size="large" color={colores.principal} />
        <Text style={estilos.texto}>Cargando canciones...</Text>
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Eliminar canciones</Text>

      <Text style={estilos.subtitulo}>
        Selecciona la canción que deseas eliminar de tu biblioteca.
      </Text>

      <FlatList
        data={canciones}
        keyExtractor={(item) => item.id}
        contentContainerStyle={estilos.lista}
        renderItem={({ item }) => (
          <View style={estilos.tarjeta}>
            <View style={estilos.informacion}>
              <Text style={estilos.nombre}>{item.nombre}</Text>
              <Text style={estilos.detalle}>{item.cantante}</Text>
            </View>

            <Pressable
              style={estilos.botonEliminar}
              onPress={() => confirmarEliminacion(item)}
            >
              <Text style={estilos.textoEliminar}>Eliminar</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <Text style={estilos.vacio}>
            No tienes canciones para eliminar.
          </Text>
        }
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 20,
  },
  centrado: {
    flex: 1,
    backgroundColor: colores.fondo,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    color: colores.texto,
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: colores.textoSecundario,
    marginTop: 8,
    marginBottom: 22,
  },
  texto: {
    color: colores.texto,
    marginTop: 10,
  },
  lista: {
    paddingBottom: 30,
  },
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  informacion: {
    flex: 1,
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
  botonEliminar: {
    backgroundColor: colores.peligro,
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 8,
  },
  textoEliminar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  vacio: {
    color: colores.textoSecundario,
    textAlign: 'center',
    marginTop: 50,
  },
});
