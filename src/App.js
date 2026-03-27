import React, { useState } from 'react';
import { Pressable, View, TextInput, StyleSheet, Text, Image } from 'react-native';

const App = () => {

  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [email, setEmail] = useState('');
  const [endereco, setEndereco] = useState('');
  const [cep, setCep] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');

  const handleShowTextPress = () => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    nome.trim() === '' ||
    sobrenome.trim() === '' ||
    email.trim() === '' ||
    endereco.trim() === '' ||
    cep.trim() === '' ||
    cidade.trim() === '' ||
    estado.trim() === ''
  ) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  if (!regex.test(email)) {
    alert('Email inválido');
    return;
  }

  alert(
    `Nome: ${nome}\nSobrenome: ${sobrenome}\nEmail: ${email}\nEndereço: ${endereco}\nCEP: ${cep}\nCidade: ${cidade}\nEstado: ${estado}`
  );
};

  const handleClearTextPress = () => {
    setNome('');
    setSobrenome('');
    setEmail('');
    setEndereco('');
    setCep('');
    setCidade('');
    setEstado('');
  };

  return (
    <View style={styles.container}>

      <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzCKIHJV-OHXzJq_cCpQ359lN6PbvbxcvOMg&s'
        }}
        style={styles.image}
      />

      <Text style={styles.title}>CADASTRO</Text>

      <Text>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome..."
        value={nome}
        onChangeText={setNome}
      />

      <Text>Sobrenome</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu sobrenome..."
        value={sobrenome}
        onChangeText={setSobrenome}
      />

      <Text>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
      />

      <Text>Endereço</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu endereço"
        value={endereco}
        onChangeText={setEndereco}
      />

      <Text>CEP</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu CEP"
        value={cep}
        onChangeText={setCep}
      />

      <Text>Cidade</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua cidade"
        value={cidade}
        onChangeText={setCidade}
      />

      <Text>Estado</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu estado"
        value={estado}
        onChangeText={setEstado}
      />

      <View style={styles.buttonContainer}>

        <Pressable style={styles.button} onPress={handleShowTextPress}>
          <Text style={styles.text}>CONFIRMAR</Text>
        </Pressable>

        <Pressable style={styles.button2} onPress={handleClearTextPress}>
          <Text style={styles.text}>LIMPAR</Text>
        </Pressable>

      </View>

    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    padding: 20,
  },

  text: {
    color: '#fff',
    fontWeight: 'bold'
  },

  image: {
    width: 400,
    height: 200,
    marginBottom: 20
  },

  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold'
  },

  input: {
    width: '100%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#000',
    marginBottom: 15,
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  button: {
    alignSelf: 'flex-start',
    backgroundColor: 'green',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 40,
  },

  button2: {
    alignSelf: 'flex-start',
    backgroundColor: 'red',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 40,
  },

});

export default App;