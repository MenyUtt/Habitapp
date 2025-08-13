import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Platform, StyleSheet, FlatList } from 'react-native';
import CardReservation from '../components/Reservations/cardReservation';
import data from '../datos/accesslogs';
import CardAccesslog from '../components/Accesslogs/cardAccesslog';

export default function AccesslogScreen() {

    const [search, setSearch] = useState("");
    const dataAccesslogs = data

    return (
        <View style={styles.Container}>
        <View>
            <TextInput
                style={styles.search}
                placeholder="Search"
                value={search}
                onChangeText={setSearch}
            />
        </View>
        <View style={styles.Container}>
            <View style={styles.cardContainer}>
                <FlatList
                    data={dataAccesslogs}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => <CardAccesslog accesslog={item}/> }
                />
            </View>
            <View></View>
        </View>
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
    },
    search : {
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 10,
        paddingHorizontal: 10,
        height: 40,
        borderRadius: 5,
        backgroundColor : 'white',
        margin : 30
    }
})
