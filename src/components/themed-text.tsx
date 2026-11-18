import { Text, type TextProps, StyleSheet } from 'react-native';

interface Props extends TextProps {
  tipo?: 'normal' | 'titulo' | 'subtitulo' | 'pequeno';
}

export function ThemedText({
  style,
  tipo = 'normal',
  ...props
}: Props) {
  return (
    <Text style={[estilos[tipo], style]} {...props} />
  );
}

const estilos = StyleSheet.create({
  normal: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pequeno: {
    fontSize: 13,
    color: '#AAB3BC',
  },
});