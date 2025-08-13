import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import * as Linking from 'expo-linking';

// Acepta { navigation } como prop
function CallbackScreen({ navigation }) { 
  const [token, setToken] = useState(null);

  useEffect(() => {
    const handleDeepLink = ({ url }) => {
      const { queryParams } = Linking.parse(url);
      if (queryParams?.token) {
        const receivedToken = queryParams.token;
        setToken(receivedToken);
        console.log("Token recibido:", receivedToken);
        
        // ---->> NAVEGACIÓN A MAINAPP <<----
        // Una vez que el token es recibido y establecido, navega a MainApp.
        // Usamos replace para que el usuario no pueda volver a la pantalla de Callback.
        navigation.replace('MainApp');
      }
    };

    // Suscribirse al evento de deep link
    const subscription = Linking.addEventListener('url', handleDeepLink);

    // Si la app ya estaba abierta y se recibió el link
    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });

    // Limpiar el listener al desmontar el componente
    return () => {
      subscription.remove();
    };
  }, [navigation]); // Agrega navigation a las dependencias del useEffect

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Callback del Cliente</Text>
      <View style={styles.resultContainer}>
        {token ? (
          <>
            <Text style={styles.label}>Token recibido:</Text>
            <Text style={styles.tokenCode}>{token}</Text>
          </>
        ) : (
          <Text>Cargando...</Text> // Cambiado para una mejor UX
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  resultContainer: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    width: '100%',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  tokenCode: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 5,
    fontFamily: 'monospace',
    color: '#333',
    width: '100%',
    textAlign: 'center',
  },
});

export default CallbackScreen;