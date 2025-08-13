import React from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import * as Linking from 'expo-linking';

// La URL de autenticación que quieres cargar
const loginUrl = 'https://login.victorobproyecto.site?redirect_uri=hotelesapp://LoginScreen';
const callbackUrl = 'hotelesapp://LoginScreen';

export default function LoginScreen({ navigation }) {
  
  // Esta función se ejecuta cada vez que la URL en el WebView cambia.
  const handleNavigationStateChange = (navState) => {
    const { url } = navState;

    // Verificamos si la nueva URL es nuestra URL de callback
    if (url && url.startsWith(callbackUrl)) {
      // Parseamos la URL para obtener los parámetros
      const { queryParams } = Linking.parse(url);

      if (queryParams?.token) {
        console.log("Token recibido:", queryParams.token);
        
        // Navegamos al usuario a la pantalla principal y limpiamos el historial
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
    marginTop: 30, // Ajusta según sea necesario para evitar el notch/barra de estado
  },
});