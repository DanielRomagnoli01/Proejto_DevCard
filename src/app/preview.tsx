

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function Preview() {
  const router = useRouter();


  const { nome, cargo, empresa, anos, tecnologia, cor } = useLocalSearchParams<{
    nome: string;
    cargo: string;
    empresa: string;
    anos: string;
    tecnologia: string;
    cor: string;
  }>();

  const primeiraLetra = nome ? nome[0].toUpperCase() : '?';

  
  let corFundo = '#3b82f6';
  if (cor === 'verde') {
    corFundo = '#22c55e';
  } else if (cor === 'roxo') {
    corFundo = '#a855f7';
  }

  const anosNum = Number(anos);
  let nivel = 'Júnior';
  let corBadge = '#9ca3af'; 

  if (anosNum >= 3 && anosNum <= 5) {
    nivel = 'Pleno';
    corBadge = '#3b82f6';
  } else if (anosNum >= 6) {
    nivel = 'Sênior';
    corBadge = '#f59e0b';
  }

  return (
    <View style={styles.container}>
      <Text style={styles.tituloPagina}>Seu Cartão</Text>

      {/* o cartão em si */}
      <View style={[styles.cartao, { backgroundColor: corFundo }]}>
        {/* avatar com a primeira letra do nome */}
        <View style={styles.avatar}>
          <Text style={styles.avatarLetra}>{primeiraLetra}</Text>
        </View>

        <Text style={styles.nome}>{nome}</Text>

        {/* cargo e empresa */}
        <Text style={styles.cargo}>{cargo}</Text>
        {empresa ? <Text style={styles.empresa}>{empresa}</Text> : null}

        {/* linha divisória simples */}
        <View style={styles.divisor} />

        <Text style={styles.especialistaLabel}>Especialista em</Text>
        <Text style={styles.tecnologia}>{tecnologia}</Text>

        {/* badge de nível */}
        <View style={[styles.badge, { backgroundColor: corBadge }]}>
          <Text style={styles.badgeTexto}>{nivel}</Text>
        </View>

        <Text style={styles.anosTexto}>{anos} anos de experiência</Text>
      </View>

      {/* botões de ação */}
      <TouchableOpacity
        style={styles.botaoEditar}
        onPress={() => router.back()}
      >
        <Text style={styles.botaoEditarTexto}>Editar dados</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoFinalizar}
        onPress={() => router.replace('/sucesso')}
      >
        <Text style={styles.botaoFinalizarTexto}>Finalizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 24,
    paddingTop: 60,
  },
  tituloPagina: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 24,
  },
  cartao: {
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    marginBottom: 24,
    // sombra básica
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarLetra: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333',
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  cargo: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 2,
  },
  empresa: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
  },
  divisor: {
    width: '80%',
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginVertical: 16,
  },
  especialistaLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  tecnologia: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  badge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
  },
  badgeTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  anosTexto: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  botaoEditar: {
    borderWidth: 1.5,
    borderColor: '#6c47e8',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  botaoEditarTexto: {
    color: '#6c47e8',
    fontSize: 15,
    fontWeight: '600',
  },
  botaoFinalizar: {
    backgroundColor: '#6c47e8',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoFinalizarTexto: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
