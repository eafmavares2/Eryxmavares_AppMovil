import { Stack } from 'expo-router';

export default function LayoutCanciones() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#101418',
        },
        headerTintColor: '#FFFFFF',
        contentStyle: {
          backgroundColor: '#101418',
        },
      }}
    >
      <Stack.Screen name="create" options={{ title: 'Crear canción' }} />
      <Stack.Screen name="list" options={{ title: 'Mis canciones' }} />
      <Stack.Screen name="edit" options={{ title: 'Editar canción' }} />
      <Stack.Screen name="delete" options={{ title: 'Eliminar canción' }} />
    </Stack>
  );
}