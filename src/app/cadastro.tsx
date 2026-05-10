/

import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function Cadastro() {
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [anos, setAnos] = useState('');
  const [tecnologia, setTecnologia] = useState('');
  const [cor, setCor] = useState('azul'); 

  const [erroNome, setErroNome] = useState('');
  const [erroCargo, setErroCargo] = useState('');
  const [erroAnos, setErroAnos] = useState('');
  const [erroTecnologia, setErroTecnologia] = useState('');

  
  function validarENavegar() {
    
    setErroNome('');
    setErroCargo('');
    setErroAnos('');
    setErroTecnologia('');

    let temErro = false;

    if (nome.trim().length === 0) {
      setErroNome('Nome é obrigatório');
      temErro = true;
    } else if (nome.trim().length < 3) {
      setErroNome('Nome precisa ter pelo menos 3 caracteres');
      temErro = true;
    }

    if (cargo.trim().length === 0) {
      setErroCargo('Cargo é obrigatório');
      temErro = true;
    }

    if (anos.trim().length === 0) {
      setErroAnos('Anos de experiência é obrigatório');
      temErro = true;
    } else if (isNaN(Number(anos)) || Number(anos) <= 0) {
      setErroAnos('Informe um número maior que 0');
      temErro = true;
    }

    if (tecnologia.trim().length === 0) {
      setErroTecnologia('Tecnologia favorita é obrigatória');
      temErro = true;
    }

    if (temErro) return;

    router.push({
      pathname: '/preview',
      params: { nome, cargo, empresa, anos, tecnologia, cor },
    });
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Cadastro</Text>
      <Text style={styles.subtitulo}>Preencha seus dados de dev</Text>

      {/* campo nome */}
      <Text style={styles.label}>Nome completo</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: João Silva"
        value={nome}
        onChangeText={setNome}
      />
      {erroNome ? <Text style={styles.erro}>{erroNome}</Text> : null}

      {/* campo cargo */}
      <Text style={styles.label}>Cargo</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Desenvolvedor Mobile"
        value={cargo}
        onChangeText={setCargo}
      />
      {erroCargo ? <Text style={styles.erro}>{erroCargo}</Text> : null}

      {/* campo empresa - é opcional, por isso não tem validação */}
      <Text style={styles.label}>Empresa (opcional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Tech Solutions"
        value={empresa}
        onChangeText={setEmpresa}
      />

      {/* campo anos - uso keyboardType numeric como o professor pediu */}
      <Text style={styles.label}>Anos de experiência</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 3"
        value={anos}
        onChangeText={setAnos}
        keyboardType="numeric"
      />
      {erroAnos ? <Text style={styles.erro}>{erroAnos}</Text> : null}

      {/* campo tecnologia */}
      <Text style={styles.label}>Tecnologia favorita</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: React Native"
        value={tecnologia}
        onChangeText={setTecnologia}
      />
      {erroTecnologia ? <Text style={styles.erro}>{erroTecnologia}</Text> : null}

      {/* seleção de cor - 3 botões, só um pode estar ativo */}
      <Text style={styles.label}>Cor do cartão</Text>
      <View style={styles.coresContainer}>
        <TouchableOpacity
          style={[styles.corBotao, cor === 'azul' && styles.corSelecionada]}
          onPress={() => setCor('azul')}
        >
          <View style={[styles.circuloCor, { backgroundColor: '#3b82f6' }]} />
          <Text style={[styles.corTexto, cor === 'azul' && styles.corTextoSelecionado]}>Azul</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.corBotao, cor === 'verde' && styles.corSelecionada]}
          onPress={() => setCor('verde')}
        >
          <View style={[styles.circuloCor, { backgroundColor: '#22c55e' }]} />
          <Text style={[styles.corTexto, cor === 'verde' && styles.corTextoSelecionado]}>Verde</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.corBotao, cor === 'roxo' && styles.corSelecionada]}
          onPress={() => setCor('roxo')}
        >
          <View style={[styles.circuloCor, { backgroundColor: '#a855f7' }]} />
          <Text style={[styles.corTexto, cor === 'roxo' && styles.corTextoSelecionado]}>Roxo</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.botao} onPress={validarENavegar}>
        <Text style={styles.botaoTexto}>Gerar Cartão</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 14,
    color: '#888',
    marginBottom: 28,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#1a1a1a',
  },
  erro: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
  coresContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  corBotao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.5,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#fff',
  },
  corSelecionada: {
    borderColor: '#6c47e8',
    backgroundColor: '#ede9fe',
  },
  circuloCor: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  corTexto: {
    fontSize: 14,
    color: '#555',
  },
  corTextoSelecionado: {
    color: '#6c47e8',
    fontWeight: '600',
  },
  botao: {
    backgroundColor: '#6c47e8',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 32,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
