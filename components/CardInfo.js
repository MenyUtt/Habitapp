import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default CardInfo = (props) => {
    const { title, image, count } = props

    return (
        <View style={styles.container}>
            <View style={styles.cardContainer}>
                <Image source={image} style={styles.image} />
                <View style={styles.textContainer}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.count}>{count}</Text>
                </View>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    container : {
        marginTop : 10,
        alignContent: 'center',
        alignItems: 'flex-start',
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 8, 
        padding: 10,     
    },
    cardContainer: {
        flexDirection: 'row', 
        alignItems: 'center', 
    },
    image: {
        width: 100,
        height: 100,
        marginRight: 30,
    },
    textContainer: {
        justifyContent: 'center', 
    },
        title: {
        fontSize: 30, 
        fontWeight: 'bold',
        color : '#1b1996ff'
    },
    count: {
        fontSize: 20, 
        color: '#666'
    }
})