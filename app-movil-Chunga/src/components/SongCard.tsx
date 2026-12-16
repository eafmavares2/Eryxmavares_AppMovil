
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Share,
  Alert,
  Platform,
} from 'react-native';

import { colores } from '../constants/theme';
import type { Cancion } from '../services/canciones';

interface Props {
  cancion: Cancion;
}

export default function TarjetaCancion({ cancion }: Props) {
  async function compartirCancion() {
    const mensaje = [
      `🎵 ${cancion.nombre}`,
      `Cantante: ${cancion.cantante}`,
      `Disco: ${cancion.disco || 'Sin disco'}`,
      `País: ${cancion.pais || 'No especificado'}`,
      `Género: ${cancion.genero || 'Sin género'}`,
      `Año: ${cancion.anio_lanzamiento || 'No especificado'}`,
      '',
      'Compartido desde B Música 🎶',
    ].join('\n');

    try {
      await Share.share({
        message: mensaje,
        title: 'Compartir canción',
      });
    } catch (error) {
      console.log('ERROR AL COMPARTIR:', error);

      if (Platform.OS === 'web') {
        alert('No se pudo compartir la canción.');
      } else {
        Alert.alert('Error', 'No se pudo compartir la canción.');
      }
    }
  }

  return (
    <View style={estilos.tarjeta}>
      <Text style={estilos.nombre}>
        {cancion.nombre}
      </Text>

      <Text style={estilos.texto}>
        Cantante: {cancion.cantante}
      </Text>

      <Text style={estilos.texto}>
        Disco: {cancion.disco || 'Sin disco'}
      </Text>

      <Text style={estilos.texto}>
        País: {cancion.pais || 'No especificado'}
      </Text>

      <Text style={estilos.texto}>
        Género: {cancion.genero || 'Sin género'}
      </Text>

      <Text style={estilos.texto}>
        Año: {cancion.anio_lanzamiento || 'No especificado'}
      </Text>

      <Pressable
        style={estilos.botonCompartir}
        onPress={compartirCancion}
      >
        <Text style={estilos.textoBoton}>
          ↗ Compartir canción
        </Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.tarjeta,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colores.borde,
  },
  nombre: {
    color: colores.principal,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  texto: {
    color: colores.textoSecundario,
    marginTop: 4,
  },
  botonCompartir: {
    backgroundColor: colores.principal,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
