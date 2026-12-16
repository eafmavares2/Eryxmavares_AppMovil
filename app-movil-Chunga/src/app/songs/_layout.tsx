
// Importa Stack de expo-router para configurar la navegación
// entre las diferentes pantallas de canciones.
import { Stack } from 'expo-router';

// Define y exporta el diseño de navegación de la sección de canciones.
export default function LayoutCanciones() {
  return (
    // Stack permite navegar entre pantallas mediante una pila.
    <Stack

      // Configura los estilos generales de las pantallas.
      screenOptions={{

        // Define el color de fondo de la barra superior.
        headerStyle: {
          backgroundColor: '#101418',
        },

        // Define el color de los textos y botones de la barra superior.
        headerTintColor: '#FFFFFF',

        // Define el color de fondo del contenido de las pantallas.
        contentStyle: {
          backgroundColor: '#101418',
        },
      }}
    >

      {/* Pantalla para crear una canción. */}
      <Stack.Screen
        name="create"
        options={{ title: 'Crear canción' }}
      />

      {/* Pantalla que muestra las canciones guardadas. */}
      <Stack.Screen
        name="list"
        options={{ title: 'Mis canciones' }}
      />

      {/* Pantalla para editar una canción existente. */}
      <Stack.Screen
        name="edit"
        options={{ title: 'Editar canción' }}
      />

      {/* Pantalla para eliminar una canción. */}
      <Stack.Screen
        name="delete"
        options={{ title: 'Eliminar canción' }}
      />

    </Stack>
  );
}
