
import { useCallback, useRef, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Alert,
} from 'react-native';

import { useFocusEffect } from 'expo-router';
import { Accelerometer } from 'expo-sensors';
import * as Haptics from 'expo-haptics';

import TarjetaCancion from '../../components/SongCard';

import {
  obtenerCanciones,
  type Cancion,
} from '../../services/canciones';

import { colores } from '../../constants/theme';

export default function ListarCanciones() {
  const [canciones, setCanciones] = useState<Cancion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');

  const ultimaSacudida = useRef(0);
  const actualizando = useRef(false);

  const cargarCanciones = useCallback(async () => {
    if (actualizando.current) return;

    actualizando.current = true;
    setCargando(true);

    try {
      const resultado = await obtenerCanciones();
      setCanciones(resultado);
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las canciones.',
      );
    } finally {
      actualizando.current = false;
      setCargando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargarCanciones();

      Accelerometer.setUpdateInterval(250);

      const suscripcion = Accelerometer.addListener(({ x, y, z }) => {
        const intensidad = Math.sqrt(x * x + y * y + z * z);
        const ahora = Date.now();

        if (
          intensidad > 1.8 &&
          ahora - ultimaSacudida.current > 1800
        ) {
          ultimaSacudida.current = ahora;

          void Haptics.impactAsync(
            Haptics.ImpactFeedbackStyle.Medium
          );

          cargarCanciones();
        }
      });

      return () => {
        suscripcion.remove();
      };
    }, [cargarCanciones]),
  );

  const normalizar = (texto: string) =>
    texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase()
      .trim();

  const termino = normalizar(busqueda);

  const cancionesFiltradas = canciones.filter((cancion) => {
    return [
      cancion.nombre,
      cancion.cantante,
      cancion.genero ?? '',
    ].some((campo) => normalizar(campo).includes(termino));
  });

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
            {busqueda.trim()
              ? `${cancionesFiltradas.length} de ${canciones.length} canciones`
              : `${canciones.length} canciones registradas`}
          </Text>
        </View>

        <Pressable
          onPress={cargarCanciones}
          style={({ pressed }) => [
            estilos.botonActualizar,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={estilos.textoActualizar}>Actualizar</Text>
        </Pressable>
      </View>

      <View style={estilos.contenedorBusqueda}>
        <Text style={estilos.iconoBusqueda}>⌕</Text>

        <TextInput
          style={estilos.buscador}
          placeholder="Buscar canción, cantante o género..."
          placeholderTextColor={colores.textoSecundario}
          value={busqueda}
          onChangeText={setBusqueda}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />

        {busqueda.length > 0 && (
          <Pressable onPress={() => setBusqueda('')}>
            <Text style={estilos.limpiarBusqueda}>✕</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        data={cancionesFiltradas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TarjetaCancion cancion={item} />
        )}
        contentContainerStyle={estilos.lista}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={estilos.vacio}>
            {busqueda.trim()
              ? 'No se encontraron canciones con esa búsqueda.'
              : 'Todavía no tienes canciones registradas.'}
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
    marginBottom: 18,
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
  contenedorBusqueda: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.tarjeta,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 18,
  },
  iconoBusqueda: {
    color: colores.principal,
    fontSize: 25,
    marginRight: 8,
  },
  buscador: {
    flex: 1,
    color: colores.texto,
    fontSize: 14,
    paddingVertical: 13,
  },
  limpiarBusqueda: {
    color: colores.textoSecundario,
    fontSize: 18,
    padding: 5,
  },
  lista: {
    paddingBottom: 30,
    flexGrow: 1,
  },
  vacio: {
    color: colores.textoSecundario,
    textAlign: 'center',
    marginTop: 50,
    paddingHorizontal: 15,
  },
});
