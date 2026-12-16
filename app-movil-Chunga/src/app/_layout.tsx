
import {
  Stack,
  useRouter,
  useSegments,
  useRootNavigationState,
} from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { obtenerAccessToken } from '../services/api';

export default function LayoutPrincipal() {
  const router = useRouter();
  const segments = useSegments();
  const navigationState = useRootNavigationState();

  const [bloqueado, setBloqueado] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const autenticado = useRef(false);
  const autenticando = useRef(false);

  async function desbloquear() {
    if (autenticando.current || autenticado.current) return;

    autenticando.current = true;
    setBloqueado(true);
    setMensaje('Verificando tu identidad...');

    try {
      const tieneHardware =
        await LocalAuthentication.hasHardwareAsync();

      const tieneBiometria =
        await LocalAuthentication.isEnrolledAsync();

      if (!tieneHardware || !tieneBiometria) {
        autenticado.current = true;
        setBloqueado(false);

        Alert.alert(
          'Biometría no configurada',
          'Puedes utilizar B Música, pero para protegerla con huella o reconocimiento facial debes configurar esta opción en los ajustes de tu teléfono.'
        );
        return;
      }

      const resultado =
        await LocalAuthentication.authenticateAsync({
          promptMessage: 'Desbloquea B Música',
          cancelLabel: 'Cancelar',
          fallbackLabel: 'Usar contraseña del dispositivo',
        });

      if (resultado.success) {
        autenticado.current = true;
        setBloqueado(false);
        setMensaje('');
      } else {
        setMensaje(
          'No se pudo verificar tu identidad. Inténtalo nuevamente.'
        );
      }
    } catch {
      setMensaje(
        'Ocurrió un problema al verificar tu identidad.'
      );
    } finally {
      autenticando.current = false;
    }
  }

  useEffect(() => {
    if (!navigationState?.key) return;

    async function verificarSesion() {
      try {
        const token = await obtenerAccessToken();
        const rutaActual = String(segments[0] ?? '');

        const estaEnAutenticacion =
          rutaActual === 'login' || rutaActual === 'register';

        if (!token) {
          autenticado.current = false;
          setBloqueado(false);

          if (!estaEnAutenticacion) {
            router.replace('/login' as any);
          }

          return;
        }

        if (estaEnAutenticacion) {
          router.replace('/' as any);
          return;
        }

        if (!autenticado.current) {
          await desbloquear();
        }
      } catch {
        autenticado.current = false;
        setBloqueado(false);
        router.replace('/login' as any);
      }
    }

    verificarSesion();
  }, [navigationState?.key, segments, router]);

  return (
    <View style={styles.contenedor}>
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
          name="login"
          options={{ title: 'Iniciar sesión' }}
        />
        <Stack.Screen
          name="register"
          options={{ title: 'Crear cuenta' }}
        />
        <Stack.Screen
          name="index"
          options={{ title: 'Mi música' }}
        />
        <Stack.Screen
          name="songs"
          options={{ headerShown: false }}
        />
      </Stack>

      {bloqueado && (
        <View style={styles.bloqueo}>
          <Text style={styles.icono}>🔒</Text>

          <Text style={styles.titulo}>
            B Música está protegida
          </Text>

          <Text style={styles.descripcion}>
            Verifica tu identidad para acceder a tu música.
          </Text>

          <Text style={styles.mensaje}>
            {mensaje}
          </Text>

          <Pressable
            style={styles.boton}
            onPress={desbloquear}
          >
            <Text style={styles.textoBoton}>
              Desbloquear con biometría
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#101418',
  },
  bloqueo: {
     ...StyleSheet.absoluteFill,
     backgroundColor: '#101418',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    zIndex: 10,
  },
  icono: {
    fontSize: 58,
    marginBottom: 20,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  descripcion: {
    color: '#B8C0C8',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
  },
  mensaje: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 25,
  },
  boton: {
    backgroundColor: '#208AEF',
    paddingVertical: 15,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
