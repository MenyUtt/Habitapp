import React from "react";
import { useEffect } from "react";
import { View, Text, StyleSheet, Image, Linking, TouchableOpacity } from "react-native";
import CallbackScreen from "./Callback";

const icon = require("../assets/logo.jpg")

  const url = 'http://64.23.212.80?redirect_uri=hotelesapp://callback';

  const handlePress = async () => {
    // Comprobar si la URL se puede abrir antes de intentar
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url); } 
    else {
      console.error("No se puede abrir la URL: " + url); }
    };


export default function LoginScreen({navigation}){
    return(
        <View style={styles.container}>
            <Image source={icon} style={styles.Image}/>
        {/*<Button title="Login" onPress={() => navigation.navigate('Login')} />  // Aquí es donde redirigimos  */}
            <View style={styles.button}>
                <TouchableOpacity onPress={handlePress}>
                    <View style={styles.button_container}>
                        <Text style={styles.button_text}>Login</Text>
                    </View>
                </TouchableOpacity>
            </View>
        {/* <ActivityIndicator size="large" color="#05deffff" style={styles.spinner}/>*/}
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
  button : {
        marginTop : 10,
        backgroundColor : '#0062ffff',
        width : 100,
        height : 40,
        alignItems : "center",
        alignContent : "center",
        borderRadius : 8
    },
    button_container : {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop : 5
    },
    button_image : {
        width : 20,
        height : 20,
        marginRight : 10
    }, 
    button_text : {
        color : '#ffffffff',
        fontWeight : "bold",
        fontSize : 20
    }
});
