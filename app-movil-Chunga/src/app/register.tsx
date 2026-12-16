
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
import { registrarUsuario } from '../services/auth';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  async function manejarRegistro() {
    if (!username.trim() || !email.trim() || !password || !confirmarPassword) {
      Alert.alert('Campos incompletos', 'Completa todos los campos.');
      return;
    }

    if (password !== confirmarPassword) {
      Alert.alert('Contraseñas diferentes', 'Las contraseñas no coinciden.');
      return;
    }

    try {
      setCargando(true);

      await registrarUsuario({
        username: username.trim(),
        email: email.trim(),
        password,
      });

      Alert.alert(
        'Registro exitoso',
        'Tu cuenta ha sido creada. Ahora puedes iniciar sesión.',
        [
          {
            text: 'Continuar',
            onPress: () => router.replace('/login' as any),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'No se pudo registrar',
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
          Crea tu cuenta y accede a tu biblioteca musical.
        </Text>
      </View>

      <View style={estilos.tarjeta}>
        <Text style={estilos.tituloFormulario}>Crear cuenta</Text>
        <Text style={estilos.descripcion}>
          Registra tus datos para comenzar.
        </Text>

        <Text style={estilos.etiqueta}>Usuario</Text>
        <TextInput
          style={estilos.input}
          placeholder="Crea un nombre de usuario"
          placeholderTextColor={colores.textoSecundario}
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={estilos.etiqueta}>Correo electrónico</Text>
        <TextInput
          style={estilos.input}
          placeholder="ejemplo@correo.com"
          placeholderTextColor={colores.textoSecundario}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={estilos.etiqueta}>Contraseña</Text>
        <TextInput
          style={estilos.input}
          placeholder="Crea una contraseña"
          placeholderTextColor={colores.textoSecundario}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        <Text style={estilos.etiqueta}>Confirmar contraseña</Text>
        <TextInput
          style={estilos.input}
          placeholder="Repite tu contraseña"
          placeholderTextColor={colores.textoSecundario}
          value={confirmarPassword}
          onChangeText={setConfirmarPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        <Pressable
          style={({ pressed }) => [
            estilos.boton,
            pressed && { opacity: 0.8 },
            cargando && { opacity: 0.6 },
          ]}
          onPress={manejarRegistro}
          disabled={cargando}
        >
          {cargando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={estilos.textoBoton}>Crear cuenta</Text>
          )}
        </Pressable>

        <View style={estilos.pie}>
          <Text style={estilos.textoPie}>¿Ya tienes una cuenta?</Text>
          <Pressable onPress={() => router.replace('/login' as any)}>
            <Text style={estilos.enlace}> Inicia sesión</Text>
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
    marginBottom: 30,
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
    marginBottom: 22,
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
    marginBottom: 17,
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
