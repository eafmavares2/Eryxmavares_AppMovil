
import { View, Text, StyleSheet } from 'react-native';
import { colores } from '../constants/theme';
import type { Cancion } from '../services/canciones';

interface Props {
  cancion: Cancion;
}

export default function TarjetaCancion({ cancion }: Props) {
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
});
