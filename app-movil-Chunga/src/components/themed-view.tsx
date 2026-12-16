import { View, type ViewProps, StyleSheet } from 'react-native';

interface Props extends ViewProps {
  tipo?: 'normal' | 'tarjeta';
}

export function ThemedView({
  style,
  tipo = 'normal',
  ...props
}: Props) {
  return (
    <View style={[estilos[tipo], style]} {...props} />
  );
}

const estilos = StyleSheet.create({
  normal: {
    backgroundColor: '#101418',
  },
  tarjeta: {
    backgroundColor: '#1B2229',
    borderRadius: 12,
    padding: 15,
  },
});