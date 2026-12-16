
// Importa useFocusEffect para ejecutar acciones cuando la pantalla obtiene el enfoque.
import { useFocusEffect } from 'expo-router';

// Importa useCallback y useState de React.
// useCallback memoriza funciones.
// useState permite guardar y actualizar información.
import { useCallback, useState } from 'react';

// Importa componentes y herramientas de React Native.
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Importa las funciones para consultar y eliminar canciones.
// También importa el tipo Cancion para definir la estructura de los datos.
import {
  eliminarCancion,
  obtenerCanciones,
  type Cancion,
} from '../../services/canciones';

// Importa los colores definidos para el diseño de la aplicación.
import { colores } from '../../constants/theme';

// Define y exporta la pantalla para eliminar canciones.
export default function EliminarCancion() {

  // Guarda la lista de canciones obtenidas desde la base de datos.
  // Inicialmente, el arreglo está vacío.
  const [canciones, setCanciones] = useState<Cancion[]>([]);

  // Controla si las canciones se están cargando.
  // Inicialmente es true porque todavía no se han consultado los datos.
  const [cargando, setCargando] = useState(true);

  // Define una función asíncrona para cargar las canciones.
  // useCallback evita crear nuevamente la función en cada renderizado.
  const cargarCanciones = useCallback(async () => {

    // Activa el indicador de carga.
    setCargando(true);

    try {

      // Consulta las canciones almacenadas en la base de datos.
      const resultado = await obtenerCanciones();

      // Guarda las canciones obtenidas en el estado.
      setCanciones(resultado);

    } catch (error) {

      // Muestra una alerta si ocurre un problema al cargar las canciones.
      Alert.alert(
        'Error',

        // Si el error es de tipo Error, muestra su mensaje.
        // De lo contrario, muestra un mensaje general.
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las canciones.'
      );

    } finally {

      // Desactiva el indicador de carga cuando termina el proceso.
      setCargando(false);
    }
  }, []);

  // Ejecuta cargarCanciones cada vez que el usuario entra a esta pantalla.
  useFocusEffect(
    useCallback(() => {
      cargarCanciones();
    }, [cargarCanciones])
  );

  // Define la función que solicita confirmación antes de eliminar una canción.
  // Recibe como parámetro la canción seleccionada.
  function confirmarEliminacion(cancion: Cancion) {

    // Muestra una ventana de confirmación al usuario.
    Alert.alert(
      'Eliminar canción',

      // Muestra el nombre de la canción que se desea eliminar.
      `¿Estás seguro de que deseas eliminar "${cancion.nombre}"?`,

      // Define las opciones disponibles en la ventana de confirmación.
      [
        {
          // Opción para cancelar la eliminación.
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          // Opción para confirmar la eliminación.
          text: 'Eliminar',

          // Identifica esta acción como una operación destructiva.
          style: 'destructive',

          // Ejecuta el proceso cuando el usuario confirma.
          onPress: async () => {
            try {

              // Elimina la canción de la base de datos utilizando su ID.
              await eliminarCancion(cancion.id);

              // Informa que la canción fue eliminada correctamente.
              Alert.alert('Éxito', 'La canción fue eliminada.');

              // Vuelve a consultar la lista para actualizar la pantalla.
              await cargarCanciones();

            } catch (error) {

              // Muestra una alerta si ocurre un problema al eliminar.
              Alert.alert(
                'Error',

                // Muestra el mensaje del error o uno general.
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

  // Comprueba si las canciones todavía se están cargando.
  if (cargando) {
    return (
      // Muestra un contenedor centrado mientras se cargan los datos.
      <View style={estilos.centrado}>

        {/* Indicador visual de carga. */}
        <ActivityIndicator
          size="large"
          color={colores.principal}
        />

        {/* Texto que informa que se están cargando las canciones. */}
        <Text style={estilos.texto}>
          Cargando canciones...
        </Text>

      </View>
    );
  }

  // Retorna la pantalla principal de eliminación de canciones.
  return (
    // Contenedor principal de la pantalla.
    <View style={estilos.contenedor}>

      {/* Título de la pantalla. */}
      <Text style={estilos.titulo}>
        Eliminar canciones
      </Text>

      {/* Instrucciones para el usuario. */}
      <Text style={estilos.subtitulo}>
        Selecciona la canción que deseas eliminar de tu biblioteca.
      </Text>

      {/* FlatList muestra las canciones en una lista desplazable. */}
      <FlatList

        // Recibe el arreglo de canciones que se mostrará.
        data={canciones}

        // Utiliza el ID de cada canción como identificador único.
        keyExtractor={(item) => item.id}

        // Aplica estilos al contenido de la lista.
        contentContainerStyle={estilos.lista}

        // Define cómo se mostrará cada canción.
        renderItem={({ item }) => (

          // Tarjeta que contiene la información de cada canción.
          <View style={estilos.tarjeta}>

            {/* Contenedor de la información de la canción. */}
            <View style={estilos.informacion}>

              {/* Muestra el nombre de la canción. */}
              <Text style={estilos.nombre}>
                {item.nombre}
              </Text>

              {/* Muestra el nombre del cantante. */}
              <Text style={estilos.detalle}>
                {item.cantante}
              </Text>

            </View>

            {/* Botón que permite eliminar la canción seleccionada. */}
            <Pressable
              style={estilos.botonEliminar}

              // Ejecuta la función de confirmación al presionar el botón.
              onPress={() => confirmarEliminacion(item)}
            >

              {/* Texto del botón de eliminación. */}
              <Text style={estilos.textoEliminar}>
                Eliminar
              </Text>

            </Pressable>

          </View>
        )}

        // Muestra este mensaje cuando no existen canciones registradas.
        ListEmptyComponent={
          <Text style={estilos.vacio}>
            No tienes canciones para eliminar.
          </Text>
        }
      />

    </View>
  );
}

// Define los estilos visuales de la pantalla de eliminación.
const estilos = StyleSheet.create({

  // Estilos del contenedor principal.
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 20,
  },

  // Estilos del contenedor del indicador de carga.
  centrado: {
    flex: 1,
    backgroundColor: colores.fondo,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Estilos del título principal.
  titulo: {
    color: colores.texto,
    fontSize: 24,
    fontWeight: 'bold',
  },

  // Estilos del texto de instrucciones.
  subtitulo: {
    color: colores.textoSecundario,
    marginTop: 8,
    marginBottom: 22,
  },

  // Estilos del texto que aparece durante la carga.
  texto: {
    color: colores.texto,
    marginTop: 10,
  },

  // Estilos del contenido de la lista.
  lista: {
    paddingBottom: 30,
  },

  // Estilos de cada tarjeta de canción.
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

  // Estilos del contenedor de información de la canción.
  informacion: {
    flex: 1,
  },

  // Estilos del nombre de la canción.
  nombre: {
    color: colores.texto,
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Estilos del nombre del cantante.
  detalle: {
    color: colores.textoSecundario,
    marginTop: 5,
  },

  // Estilos del botón para eliminar.
  botonEliminar: {
    backgroundColor: colores.peligro,
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 8,
  },

  // Estilos del texto del botón de eliminación.
  textoEliminar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  // Estilos del mensaje cuando no hay canciones.
  vacio: {
    color: colores.textoSecundario,
    textAlign: 'center',
    marginTop: 50,
  },
});
