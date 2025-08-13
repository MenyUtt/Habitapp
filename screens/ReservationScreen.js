import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Platform, StyleSheet, FlatList } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import CardReservation from '../components/Reservations/cardReservation';
import reservations from '../datos/reservations';

export default function ReservationScreen() {

    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
    const dataReservations = reservations;

    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowPicker(Platform.OS === 'ios');
        setDate(currentDate);
    };

    return (
        <View style={styles.Container}>
            <View>
                <Text style={styles.label}>Fecha de reservación</Text>
                <TouchableOpacity onPress={() => setShowPicker(true)}>
                    <TextInput
                    style={styles.input}
                    placeholder="Selecciona una fecha"
                    value={date.toLocaleDateString()}
                    editable={false}
                    pointerEvents="none"
                    />
                </TouchableOpacity>

                {showPicker && (
                    <DateTimePicker
                    value={date}
                    mode="date"
                    display="default"
                    onChange={onChange}
                    />
                )}
            </View>
            <View style={styles.cardContainer}>
                <FlatList
                    data={dataReservations}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => <CardReservation reservation={item}/> }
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
