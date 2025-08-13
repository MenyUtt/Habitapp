import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Platform, StyleSheet, FlatList } from 'react-native';
import CardReservation from '../components/Reservations/cardReservation';
import tags from '../datos/tags';
import CardTags from '../components/Tags/cardTags';

export default function TagsScreen() {

    const dataTags = tags

    return (
        <View style={styles.Container}>
            <View style={styles.cardContainer}>
                <FlatList
                    data={dataTags}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => <CardTags tag={item}/> }
                />
            </View>
            <View></View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container : {
        marginTop : 30,
        padding : 20
    },
    label: {
        marginBottom: 6,
        fontSize: 16,
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    cardContainer : {
        marginTop : 30,
        alignContent : "center",
        alignItems : "center"
    }
})
