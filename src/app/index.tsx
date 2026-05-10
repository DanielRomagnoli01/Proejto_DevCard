

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* ícone simples representando um cartão */}
      <View style={styles.iconCard}>
        <Text style={styles.iconText}>💳</Text>
      </View>

      <Text style={styles.titulo}>DevCard</Text>
      <Text style={styles.subtitulo}>Seu cartão de visita digital de dev mobile</Text>

      {/* botão principal que leva pro formulário */}
      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push('/cadastro')}
      >
        <Text style={styles.botaoTexto}>Criar meu cartão</Text>
      </TouchableOpacity>

      <Text style={styles.rodape}>Aplicações Móveis · Aula 7</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconCard: {
    backgroundColor: '#ede9fe',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },
  iconText: {
    fontSize: 48,
  },
  titulo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#6c47e8',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 22,
  },
  botao: {
    backgroundColor: '#6c47e8',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  rodape: {
    marginTop: 32,
    fontSize: 12,
    color: '#aaa',
  },
});
