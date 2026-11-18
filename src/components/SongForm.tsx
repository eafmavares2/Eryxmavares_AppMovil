
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

import { colores } from '../constants/theme';

interface Props {
  datos: {
    nombre: string;
    cantante: string;
    disco: string;
    pais: string;
    genero: string;
    anio_lanzamiento: string;
  };
  cambiarDatos: (datos: Props['datos']) => void;
}

const campos = [
  { nombre: 'nombre', etiqueta: 'Nombre de la canción' },
  { nombre: 'cantante', etiqueta: 'Cantante' },
  { nombre: 'disco', etiqueta: 'Disco o álbum' },
  { nombre: 'pais', etiqueta: 'País' },
  { nombre: 'genero', etiqueta: 'Género musical' },
  { nombre: 'anio_lanzamiento', etiqueta: 'Año de lanzamiento' },
] as const;

export default function FormularioCancion({
  datos,
  cambiarDatos,
}: Props) {
  return (
    <View>
      {campos.map((campo) => (
        <View key={campo.nombre} style={estilos.grupo}>
          <Text style={estilos.etiqueta}>
            {campo.etiqueta}
          </Text>

          <TextInput
            style={estilos.input}
            placeholder={campo.etiqueta}
            placeholderTextColor={colores.textoSecundario}
            value={datos[campo.nombre]}
            keyboardType={
              campo.nombre === 'anio_lanzamiento'
                ? 'numeric'
                : 'default'
            }
            onChangeText={(valor) =>
              cambiarDatos({
                ...datos,
                [campo.nombre]: valor,
              })
            }
          />
        </View>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: {
    marginBottom: 15,
  },
  etiqueta: {
    color: colores.texto,
    marginBottom: 7,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colores.tarjeta,
    color: colores.texto,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colores.borde,
  },
});
