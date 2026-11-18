
import { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Alert,
} from 'react-native';
import { useFocusEffect } from 'expo-router';

import TarjetaCancion from '../../components/SongCard';
import {
  obtenerCanciones,
  type Cancion,
} from '../../services/canciones';
import { colores } from '../../constants/theme';

export default function ListarCanciones() {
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
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las canciones.'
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
      <View style={estilos.encabezado}>
        <View>
          <Text style={estilos.titulo}>Mi biblioteca</Text>
          <Text style={estilos.subtitulo}>
            {canciones.length} canciones registradas
          </Text>
        </View>

        <Pressable onPress={cargarCanciones} style={estilos.botonActualizar}>
          <Text style={estilos.textoActualizar}>Actualizar</Text>
        </Pressable>
      </View>

      <FlatList
        data={canciones}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TarjetaCancion cancion={item} />
        )}
        contentContainerStyle={estilos.lista}
        ListEmptyComponent={
          <Text style={estilos.vacio}>
            Todavía no tienes canciones registradas.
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  titulo: {
    color: colores.texto,
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: colores.textoSecundario,
    marginTop: 5,
  },
  texto: {
    color: colores.texto,
    marginTop: 12,
  },
  botonActualizar: {
    backgroundColor: colores.tarjeta,
    padding: 10,
    borderRadius: 8,
  },
  textoActualizar: {
    color: colores.principal,
    fontWeight: 'bold',
  },
  lista: {
    paddingBottom: 30,
  },
  vacio: {
    color: colores.textoSecundario,
    textAlign: 'center',
    marginTop: 50,
  },
});
