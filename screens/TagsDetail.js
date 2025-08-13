import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Platform, StyleSheet, FlatList } from 'react-native';
import CardTagsDetail from '../components/Tags/cardTagsDetail';

export default function TagsDetail({route}){

    const { tags, roomId } = route.params;

    return (
        <View style={styles.Container}>
            <View>
                <Text>{roomId}</Text>
            </View>
            <View style={styles.cardContainer}>
                <FlatList
                    data={tags}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => <CardTagsDetail tags={item}/> }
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