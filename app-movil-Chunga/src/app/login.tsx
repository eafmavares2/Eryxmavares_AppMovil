
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { colores } from '../constants/theme';
import { iniciarSesion } from '../services/auth';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  async function manejarInicioSesion() {
    if (!username.trim() || !password) {
      Alert.alert('Campos incompletos', 'Ingresa tu usuario y contraseña.');
      return;
    }

    try {
      setCargando(true);

      await iniciarSesion({
        username: username.trim(),
        password,
      });

      router.replace('/');
    } catch (error) {
      Alert.alert(
        'No se pudo iniciar sesión',
        error instanceof Error ? error.message : 'Inténtalo nuevamente.'
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <ScrollView
      style={estilos.contenedor}
      contentContainerStyle={estilos.contenido}
      keyboardShouldPersistTaps="handled"
    >
      <View style={estilos.encabezado}>
        <Text style={estilos.icono}>♫</Text>
        <Text style={estilos.titulo}>MI BIBLIOTECA</Text>
        <Text style={estilos.subtitulo}>
          Tu música, organizada en un solo lugar.
        </Text>
      </View>

      <View style={estilos.tarjeta}>
        <Text style={estilos.tituloFormulario}>Bienvenido</Text>
        <Text style={estilos.descripcion}>
          Inicia sesión para acceder a tu biblioteca musical.
        </Text>

        <Text style={estilos.etiqueta}>Usuario</Text>
        <TextInput
          style={estilos.input}
          placeholder="Ingresa tu usuario"
          placeholderTextColor={colores.textoSecundario}
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={estilos.etiqueta}>Contraseña</Text>
        <TextInput
          style={estilos.input}
          placeholder="Ingresa tu contraseña"
          placeholderTextColor={colores.textoSecundario}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        <Pressable
          style={({ pressed }) => [
            estilos.boton,
            pressed && { opacity: 0.8 },
            cargando && { opacity: 0.6 },
          ]}
          onPress={manejarInicioSesion}
          disabled={cargando}
        >
          {cargando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={estilos.textoBoton}>Iniciar sesión</Text>
          )}
        </Pressable>

        <View style={estilos.pie}>
          <Text style={estilos.textoPie}>¿No tienes una cuenta?</Text>

          <Pressable onPress={() => router.push('/register' as any)}>
            <Text style={estilos.enlace}> Regístrate aquí</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 22,
  },
  encabezado: {
    alignItems: 'center',
    marginBottom: 35,
  },
  icono: {
    color: colores.principal,
    fontSize: 65,
    marginBottom: 8,
  },
  titulo: {
    color: colores.texto,
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: colores.textoSecundario,
    marginTop: 9,
    fontSize: 14,
    textAlign: 'center',
  },
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colores.borde,
    padding: 22,
  },
  tituloFormulario: {
    color: colores.texto,
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  descripcion: {
    color: colores.textoSecundario,
    fontSize: 13,
    marginBottom: 25,
  },
  etiqueta: {
    color: colores.texto,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: colores.fondo,
    color: colores.texto,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colores.borde,
    marginBottom: 19,
  },
  boton: {
    backgroundColor: colores.principal,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pie: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 23,
  },
  textoPie: {
    color: colores.textoSecundario,
  },
  enlace: {
    color: colores.principal,
    fontWeight: 'bold',
  },
});
