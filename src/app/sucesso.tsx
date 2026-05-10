
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Sucesso() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* ícone de sucesso com um círculo verde atrás */}
      <View style={styles.iconContainer}>
        <View style={styles.iconCircleOuter}>
          <View style={styles.iconCircleInner}>
            <Text style={styles.iconEmoji}>✓</Text>
          </View>
        </View>
      </View>

      <Text style={styles.titulo}>Cartão criado{'\n'}com sucesso!</Text>

      <Text style={styles.descricao}>
        Seu cartão de visita digital está pronto.{'\n'}
        Compartilhe com a galera!
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.botaoTexto}>Criar outro cartão</Text>
      </TouchableOpacity>

      {/* link secundário */}
      <TouchableOpacity onPress={() => router.replace('/')}>
        <Text style={styles.linkVoltar}>Voltar ao início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconCircleOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: {
    fontSize: 36,
    color: '#fff',
    fontWeight: 'bold',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 34,
  },
  descricao: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 40,
  },
  botao: {
    backgroundColor: '#6c47e8',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  linkVoltar: {
    color: '#6c47e8',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});
