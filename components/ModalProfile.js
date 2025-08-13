// ModalProfile.jsx
import React, { useState } from 'react';
import { View, Text, TextInput, Modal, Button, StyleSheet } from 'react-native';

export default function ModalProfile({ visible, onClose, user }) {

    const {name, email, phone} = user

    const [formData, setFormData] = useState({
        name: name,
        email: email,
        phone: phone
    });

    const handleInputChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        console.log('Formulario enviado:', formData);
        onClose(); // Cierra el modal desde el padre
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.modalBackground}>
                <View style={styles.modalContainer}>
                    <Text style={styles.title}>Change User Info</Text>

                    <TextInput
                        placeholder="Nombre"
                        style={styles.input}
                        value={formData.name}
                        onChangeText={(text) => handleInputChange('name', text)}
                    />
                    <TextInput
                        placeholder="Email"
                        style={styles.input}
                        value={formData.email}
                        onChangeText={(text) => handleInputChange('email', text)}
                    />
                    <TextInput
                        placeholder="Phone"
                        style={styles.input}
                        value={formData.phone}
                        onChangeText={(text) => handleInputChange('phone', text)}
                    />

                    <View style={styles.buttonRow}>
                        <Button title="Back" color="gray" onPress={onClose} />
                        <Button title="Update" color="orange" onPress={handleSubmit} />
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalBackground: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    modalContainer: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        elevation: 5,
        backgroundColor : '#141340ff'
    },
    title: {
        fontSize: 18,
        marginBottom: 12,
        fontWeight: 'bold',
        color : 'white',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 10,
        paddingHorizontal: 10,
        height: 40,
        borderRadius: 5,
        backgroundColor : 'white'
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
});
