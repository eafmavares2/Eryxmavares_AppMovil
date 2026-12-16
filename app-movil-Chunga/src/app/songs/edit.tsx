
// Importa useEffect y useState de React.
// useEffect permite ejecutar funciones cuando se carga la pantalla.
// useState permite guardar y actualizar información.
import { useEffect, useState } from 'react';

// Importa componentes y herramientas de React Native.
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

// Importa el formulario reutilizable para ingresar los datos de una canción.
import FormularioCancion from '../../components/SongForm';

// Importa las funciones para consultar y actualizar canciones.
// También importa el tipo Cancion para definir la estructura de los datos.
import {
  obtenerCanciones,
  actualizarCancion,
  type Cancion,
} from '../../services/canciones';

// Importa los colores definidos para el diseño de la aplicación.
import { colores } from '../../constants/theme';

// Define los valores iniciales de los campos del formulario.
const datosIniciales = {
  nombre: '',
  cantante: '',
  disco: '',
  pais: '',
  genero: '',
  anio_lanzamiento: '',
};

// Define y exporta la pantalla para editar canciones.
export default function EditarCancion() {

  // Guarda la lista de canciones obtenidas desde la base de datos.
  const [canciones, setCanciones] = useState<Cancion[]>([]);

  // Guarda la canción que el usuario selecciona para editar.
  // null significa que todavía no se ha seleccionado ninguna canción.
  const [seleccionada, setSeleccionada] = useState<Cancion | null>(null);

  // Guarda los datos que se muestran y modifican en el formulario.
  const [datos, setDatos] = useState(datosIniciales);

  // Controla si la aplicación está cargando las canciones.
  const [cargando, setCargando] = useState(true);

  // Controla si se están guardando los cambios de una canción.
  const [guardando, setGuardando] = useState(false);

  // Define una función asíncrona para consultar las canciones.
  async function cargarCanciones() {

    // Activa el indicador de carga.
    setCargando(true);

    try {

      // Obtiene las canciones de la base de datos y las guarda en el estado.
      setCanciones(await obtenerCanciones());

    } catch (error) {

      // Muestra una alerta si ocurre un problema al consultar las canciones.
      Alert.alert(
        'Error',

        // Si el error es de tipo Error, muestra su mensaje.
        // De lo contrario, muestra un mensaje general.
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las canciones.'
      );

    } finally {

      // Desactiva el indicador de carga cuando termina la consulta.
      setCargando(false);
    }
  }

  // Ejecuta cargarCanciones cuando se abre por primera vez la pantalla.
  useEffect(() => {
    cargarCanciones();
  }, []);

  // Define la función para seleccionar una canción que se desea editar.
  // Recibe la canción seleccionada como parámetro.
  function seleccionarCancion(cancion: Cancion) {

    // Guarda la canción seleccionada.
    setSeleccionada(cancion);

    // Coloca los datos actuales de la canción en el formulario.
    setDatos({
      nombre: cancion.nombre,
      cantante: cancion.cantante,

      // Si el disco es null, coloca una cadena vacía.
      disco: cancion.disco ?? '',

      // Si el país es null, coloca una cadena vacía.
      pais: cancion.pais ?? '',

      // Si el género es null, coloca una cadena vacía.
      genero: cancion.genero ?? '',

      // Convierte el año a texto para mostrarlo en el formulario.
      // Si no existe, coloca una cadena vacía.
      anio_lanzamiento: cancion.anio_lanzamiento?.toString() ?? '',
    });
  }

  // Define la función asíncrona para guardar los cambios realizados.
  async function guardarCambios() {

    // Comprueba que exista una canción seleccionada.
    // Si no hay ninguna, detiene la función.
    if (!seleccionada) return;

    // Comprueba que el nombre y el cantante no estén vacíos.
    if (!datos.nombre.trim() || !datos.cantante.trim()) {

      // Muestra un mensaje indicando los campos obligatorios.
      Alert.alert(
        'Campos obligatorios',
        'El nombre y el cantante son necesarios.'
      );

      // Detiene el proceso si faltan datos.
      return;
    }

    // Obtiene el año ingresado y elimina espacios innecesarios.
    const anio = datos.anio_lanzamiento.trim();

    // Comprueba que el año tenga exactamente cuatro cifras.
    if (anio && !/^\d{4}$/.test(anio)) {

      // Muestra un mensaje si el año tiene un formato incorrecto.
      Alert.alert(
        'Año incorrecto',
        'Ingresa un año de cuatro cifras.'
      );

      // Detiene el proceso si el año no es válido.
      return;
    }

    // Activa el estado de carga para indicar que se están guardando los cambios.
    setGuardando(true);

    try {

      // Actualiza la canción seleccionada en la base de datos.
      // Utiliza su ID para identificar qué registro debe modificarse.
      await actualizarCancion(seleccionada.id, {

        // Envía el nombre actualizado sin espacios innecesarios.
        nombre: datos.nombre.trim(),

        // Envía el nombre actualizado del cantante.
        cantante: datos.cantante.trim(),

        // Envía el disco o null si el campo está vacío.
        disco: datos.disco.trim() || null,

        // Envía el país o null si el campo está vacío.
        pais: datos.pais.trim() || null,

        // Envía el género o null si el campo está vacío.
        genero: datos.genero.trim() || null,

        // Convierte el año a número o guarda null si está vacío.
        anio_lanzamiento: anio ? Number(anio) : null,
      });

      // Informa que la canción fue actualizada correctamente.
      Alert.alert(
        'Éxito',
        'La canción se actualizó correctamente.'
      );

      // Limpia la selección de la canción.
      setSeleccionada(null);

      // Restablece los campos del formulario.
      setDatos(datosIniciales);

      // Vuelve a cargar las canciones para mostrar los datos actualizados.
      await cargarCanciones();

    } catch (error) {

      // Muestra una alerta si ocurre un problema al actualizar la canción.
      Alert.alert(
        'Error',

        // Muestra el mensaje del error o uno general.
        error instanceof Error
          ? error.message
          : 'No se pudo actualizar la canción.'
      );

    } finally {

      // Desactiva el estado de guardado al finalizar el proceso.
      setGuardando(false);
    }
  }

  // Comprueba si las canciones todavía se están cargando.
  if (cargando) {
    return (
      // Muestra un contenedor centrado mientras se consultan los datos.
      <View style={estilos.centrado}>

        {/* Indicador visual de carga. */}
        <ActivityIndicator
          size="large"
          color={colores.principal}
        />

      </View>
    );
  }

  // Retorna la estructura visual de la pantalla de edición.
  return (
    // Permite desplazar verticalmente el contenido de la pantalla.
    <ScrollView style={estilos.contenedor}>

      {/* Contenedor principal de la pantalla. */}
      <View style={estilos.contenido}>

        {/* Título de la pantalla. */}
        <Text style={estilos.titulo}>
          Editar canción
        </Text>

        {/* Instrucciones para seleccionar una canción. */}
        <Text style={estilos.subtitulo}>
          Selecciona una canción para modificar sus datos.
        </Text>

        {/* Recorre las canciones y crea una opción para cada una. */}
        {canciones.map((cancion) => (

          // Botón que permite seleccionar una canción.
          <Pressable
            key={cancion.id}

            // Aplica un estilo diferente si la canción está seleccionada.
            style={[
              estilos.opcion,
              seleccionada?.id === cancion.id && estilos.opcionSeleccionada,
            ]}

            // Ejecuta la función para cargar los datos de la canción seleccionada.
            onPress={() => seleccionarCancion(cancion)}
          >

            {/* Muestra el nombre de la canción. */}
            <Text style={estilos.nombre}>
              {cancion.nombre}
            </Text>

            {/* Muestra el nombre del cantante. */}
            <Text style={estilos.detalle}>
              {cancion.cantante}
            </Text>

          </Pressable>
        ))}

        {/* Comprueba si no existen canciones registradas. */}
        {canciones.length === 0 && (
          <Text style={estilos.subtitulo}>
            No hay canciones para editar.
          </Text>
        )}

        {/* Muestra el formulario únicamente cuando hay una canción seleccionada. */}
        {seleccionada && (
          <>

            {/* Título de la sección donde se modifican los datos. */}
            <Text style={estilos.seccion}>
              Modificar información
            </Text>

            {/* Muestra el formulario con los datos de la canción seleccionada. */}
            <FormularioCancion
              datos={datos}
              cambiarDatos={setDatos}
            />

            {/* Botón para guardar las modificaciones. */}
            <Pressable
              style={estilos.boton}

              // Ejecuta la función que actualiza la canción.
              onPress={guardarCambios}

              // Deshabilita el botón mientras se guardan los cambios.
              disabled={guardando}
            >

              {/* Cambia el texto según el estado del guardado. */}
              <Text style={estilos.textoBoton}>
                {guardando ? 'Guardando...' : 'Guardar cambios'}
              </Text>

            </Pressable>

          </>
        )}

      </View>
    </ScrollView>
  );
}

// Define los estilos visuales de la pantalla de edición.
const estilos = StyleSheet.create({

  // Estilos del contenedor desplazable.
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },

  // Estilos del contenido principal.
  contenido: {
    padding: 20,
  },

  // Estilos del contenedor del indicador de carga.
  centrado: {
    flex: 1,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Estilos del título principal.
  titulo: {
    color: colores.texto,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  // Estilos del texto de instrucciones.
  subtitulo: {
    color: colores.textoSecundario,
    marginBottom: 20,
  },

  // Estilos de cada opción de canción.
  opcion: {
    backgroundColor: colores.tarjeta,
    borderColor: colores.borde,
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },

  // Estilo adicional para identificar la canción seleccionada.
  opcionSeleccionada: {
    borderColor: colores.principal,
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

  // Estilos del título de la sección de modificación.
  seccion: {
    color: colores.principal,
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 15,
  },

  // Estilos del botón para guardar los cambios.
  boton: {
    backgroundColor: colores.principal,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },

  // Estilos del texto del botón.
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
