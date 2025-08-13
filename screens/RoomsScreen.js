import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TextInput, FlatList } from "react-native";
import CardInfo from "../components/Rooms/CardInfo";
import data from "../datos/rooms";

export default function RoomsScreen(){

    const [search, setSearch] = useState("");
    const dataRooms = data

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
            <View style={styles.cardContainer}>
                <FlatList
                    data={dataRooms}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => <CardInfo room={item}/> }
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container : {
        marginTop : 30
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
    },
    cardContainer : {
        alignContent : "center",
        alignItems : "center"
    }
})