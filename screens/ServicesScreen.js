import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TextInput, FlatList } from "react-native";
import CardService from "../components/Services/cardServices";
import data from "../datos/services";

export default function ServicesScreen(){

    const [search, setSearch] = useState("");
    const dataServices = data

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
                    data={dataServices}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => <CardService service={item}/> }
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
