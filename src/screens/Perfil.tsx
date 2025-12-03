import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function Perfil() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  // Recebe os dados enviados pela navegação
  const { nome, email, foto } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meu Perfil</Text>

      <Image source={{ uri: foto }} style={styles.image} />

      <Text style={styles.text}>Nome: {nome}</Text>
      <Text style={styles.text}>E-mail: {email}</Text>

      <Button title="Voltar" onPress={() => navigation.goBack()} />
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
    marginBottom: 20
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 10,
    marginBottom: 20
  },
  text: {
    fontSize: 18,
    marginBottom: 10
  }
});