
import { Stack } from 'expo-router';

export default function LayoutPrincipal() {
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
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Mi música',
        }}
      />

      <Stack.Screen
        name="songs"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
