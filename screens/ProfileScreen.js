// ProfileScreen.jsx
import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import ModalProfile from "../components/ModalProfile";

const imageUser = require("../assets/user2.0.png");
const imageEdit = require("../assets/pencil.png");

const user = {
    name: "mateo",
    email: "mateo@gmail.com",
    created_At: "2025-06-12",
    phone: "8723445221"
};

const { name, email, created_At, phone } = user;

export const ProfileScreen = () => {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <View style={styles.container}>
            <View style={styles.profileContainer}>
                <Image source={imageUser} style={styles.imagen} />
                <Text style={styles.textUser}>Mateo Reyes</Text>
            </View>

            <View style={styles.textContainer}>
                <View style={styles.row}>
                    <Text style={styles.textLabel}>Name: </Text>
                    <Text style={styles.showText}>{name}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.textLabel}>Email: </Text>
                    <Text style={styles.showText}>{email}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.textLabel}>Created: </Text>
                    <Text style={styles.showText}>{created_At}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.textLabel}>Phone: </Text>
                    <Text style={styles.showText}>{phone}</Text>
                </View>
            </View>

            <View style={styles.button}>
                <TouchableOpacity onPress={() => setModalVisible(true)}>
                    <View style={styles.button_container}>
                        <Image source={imageEdit} style={styles.button_image} />
                        <Text style={styles.button_text}>Edit</Text>
                    </View>
                </TouchableOpacity>
            </View>
            <ModalProfile visible={modalVisible} onClose={() => setModalVisible(false)} user={user}/>
        </View>
    );
};


const styles = StyleSheet.create({
    container : {
        alignContent: 'center',
        alignItems: 'flex-start',
        marginTop : 50,
        padding : 20,
        marginLeft : 10
    },
    profileContainer : {
        flexDirection : "row",
        alignItems : "center"
    },
    imagen : {
        width : 120,
        height : 120,
        marginRight : 20
    },
    textUser : {
        fontSize : 30,
        fontWeight : 'bold',
        color : '#1b1996ff'
    },
    textContainer: {
        marginTop: 50
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        marginTop : 10
    },
    textLabel: {
        fontSize: 20,
        fontWeight: "bold",
        color: '#000',
        marginRight: 10,
        width: 100
    },
    showText: {
        fontSize: 20,
        color: '#5d5d5dff'
    },

    button : {
        marginTop : 10,
        backgroundColor : '#ffc400ff',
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



})