import React from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import * as Linking from 'expo-linking';

// 1. Crear la URL de callback dinámicamente
// Esto genera una URL como: exp://192.168.x.x:19000/--/LoginScreen
const callbackUrl = Linking.createURL('LoginScreen');

// 2. Construir la URL de login usando el callback dinámico
const loginUrl = `https://login.victorobproyecto.site?redirect_uri=${encodeURIComponent(callbackUrl)}`;


export default function LoginScreen({ navigation }) {

  const handleNavigationStateChange = (navState) => {
    const { url } = navState;

    // Comprobamos si la URL actual comienza con nuestra URL de callback
    if (url && url.startsWith(callbackUrl)) {
        const token = url.split('token=')[1];

        if (token) {
            console.log("Token recibido:", token);
            // Aquí deberías guardar el token de forma segura
            navigation.replace('MainApp');
        }
    }
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: loginUrl }}
        onNavigationStateChange={handleNavigationStateChange}
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#081428ff',
  },
  webview: {
    flex: 1,
    marginTop: 30,
  },
});