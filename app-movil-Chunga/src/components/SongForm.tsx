
// Importa los componentes necesarios para crear el formulario.
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

// Importa los colores utilizados en el diseño de la aplicación.
import { colores } from '../constants/theme';

// Define las propiedades que recibe el componente FormularioCancion.
interface Props {
  // Contiene los datos ingresados en cada campo del formulario.
  datos: {
    nombre: string;
    cantante: string;
    disco: string;
    pais: string;
    genero: string;
    anio_lanzamiento: string;
  };

  // Función que permite actualizar los datos del formulario.
  cambiarDatos: (datos: Props['datos']) => void;
}

// Arreglo que define los campos que tendrá el formulario.
const campos = [
  { nombre: 'nombre', etiqueta: 'Nombre de la canción' },
  { nombre: 'cantante', etiqueta: 'Cantante' },
  { nombre: 'disco', etiqueta: 'Disco o álbum' },
  { nombre: 'pais', etiqueta: 'País' },
  { nombre: 'genero', etiqueta: 'Género musical' },
  { nombre: 'anio_lanzamiento', etiqueta: 'Año de lanzamiento' },
] as const;

// Componente reutilizable que muestra el formulario de una canción.
export default function FormularioCancion({
  datos,
  cambiarDatos,
}: Props) {
  return (
    // Contenedor principal de todos los campos del formulario.
    <View>

      {/* Recorre el arreglo campos y crea un campo de entrada por cada elemento. */}
      {campos.map((campo) => (
        // Contenedor individual de cada campo.
        <View key={campo.nombre} style={estilos.grupo}>

          {/* Muestra la etiqueta que identifica el campo. */}
          <Text style={estilos.etiqueta}>
            {campo.etiqueta}
          </Text>

          {/* Campo donde el usuario puede escribir la información. */}
          <TextInput
            // Aplica los estilos del campo de entrada.
            style={estilos.input}

            // Muestra una indicación cuando el campo está vacío.
            placeholder={campo.etiqueta}

            // Define el color del texto de indicación.
            placeholderTextColor={colores.textoSecundario}

            // Muestra el valor actual del campo.
            value={datos[campo.nombre]}

            // Si el campo es el año, muestra el teclado numérico.
            keyboardType={
              campo.nombre === 'anio_lanzamiento'
                ? 'numeric'
                : 'default'
            }

            // Actualiza el campo cuando el usuario escribe.
            onChangeText={(valor) =>
              cambiarDatos({
                // Copia los datos que ya estaban registrados.
                ...datos,

                // Actualiza únicamente el campo que se está modificando.
                [campo.nombre]: valor,
              })
            }
          />
        </View>
      ))}
    </View>
  );
}

// Define los estilos visuales del formulario.
const estilos = StyleSheet.create({

  // Espacio entre cada grupo de etiqueta y campo.
  grupo: {
    marginBottom: 15,
  },

  // Estilo de las etiquetas de los campos.
  etiqueta: {
    color: colores.texto,
    marginBottom: 7,
    fontWeight: '600',
  },

  // Estilo de las cajas donde se ingresa la información.
  input: {
    backgroundColor: colores.tarjeta,
    color: colores.texto,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colores.borde,
  },
});
