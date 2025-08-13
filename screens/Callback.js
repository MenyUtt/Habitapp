import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import * as Linking from 'expo-linking';

function CallbackScreen() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const handleDeepLink = ({ url }) => {
      const { queryParams } = Linking.parse(url);
      if (queryParams?.token) {
        setToken(queryParams.token);
        console.log("Token recibido:", queryParams.token);
        // Aquí podrías guardar el token en AsyncStorage si quieres
        // AsyncStorage.setItem('auth_token', queryParams.token);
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
  }, []);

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
          <Text>Esperando token...</Text>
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