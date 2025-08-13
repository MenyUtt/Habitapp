import React from "react";
import { useState, useEffect } from "react";
import { View, Image, ActivityIndicator, TouchableOpacity, Text, StyleSheet } from "react-native";

const icon = require("../assets/logo.jpg")


export default function SplashScreen({navigation}){
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() =>{
      const timer = setTimeout(()=>{
        setIsLoading(false); 
      }, 4000);


      return () => clearTimeout(timer)

  },[])


    return(
        <View style={styles.container}>
            <Image source={icon} style={styles.Image}/>
            {isLoading ? (
              <ActivityIndicator size="large" color="#05deffff" style={styles.spinner} />
            ) : (
              <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.replace("Login")} // 4. Navegación al presionar
              >
                <Text style={styles.buttonText}>Login</Text>
              </TouchableOpacity>
      )}
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#081428ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Image : {
    width : 300,
    height : 300,
    marginBottom: 30,
    resizeMode: 'contain'
  },
  spinner: {
    marginTop: 20
  },
  button: {
    marginTop: 20,
    backgroundColor: '#007bff', // Color azul
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
