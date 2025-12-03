import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';

export default function Cadastro() {
  const navigation = useNavigation<any>();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [foto, setFoto] = useState<string | null>(null);

  // Função para tirar foto
  const tirarFoto = async () => {
    // Solicita permissão da câmera
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      alert('Permissão negada!');
      return;
    }

    // Abre a câmera
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    // Se a foto foi tirada, salva o URI
    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  // Envia para a outra tela
  const irParaPerfil = () => {
    if (!nome || !email || !foto) {
      alert('Preencha todos os campos e tire uma foto.');
      return;
    }

    navigation.navigate('Perfil', { nome, email, foto });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <Button title="Tirar Foto"
       onPress={tirarFoto} 
       />

      {foto && <Image source={{ uri: foto }} style={styles.image} />}

      <Button title="Ver Perfil" 
      onPress={irParaPerfil} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center'
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    borderWidth: 2,
    marginBottom: 10,
    padding: 10,
    borderRadius: 10
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 15,
    borderRadius: 10,
    marginBottom: 15,
  }
});