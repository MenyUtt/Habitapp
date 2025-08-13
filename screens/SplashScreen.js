import React from "react";
import { useEffect } from "react";
import { View, Image, ActivityIndicator, StyleSheet } from "react-native";

const icon = require("../assets/logo.jpg")


export default function SplashScreen({navigation}){

  useEffect(() =>{
      const timer = setTimeout(()=>{
        navigation.replace("Login")
      },4000)

      return () => clearTimeout(timer)

  },[])


    return(
        <View style={styles.container}>
            <Image source={icon} style={styles.Image}/>
            <ActivityIndicator size="large" color="#05deffff" style={styles.spinner}/>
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
  }
});
