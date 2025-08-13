import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function CardService({service}){  


    const {id, description, status} = service

    return (
        <View style={styles.cardContainer}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardHeaderTitle}>{id}</Text>
            </View>
            <View style={styles.cardBody}>
                <View style={styles.section}>
                <Text style={styles.sectionTitle}>Description</Text>
                <Text style={styles.sectionContent}>{description}</Text>
                </View>
                <View style={styles.section}>
                <Text style={styles.sectionTitle}>Status</Text>
                <View style={[styles.statusBadge, { backgroundColor: status === 'finished' ? 'green' : "orange"}]}>
                    <Text style={styles.statusText}>{status}</Text>
                </View>
                </View>

                <View style={styles.actionButtonsContainer}>
                <TouchableOpacity style={[styles.actionButton, styles.deleteButton]}>
                    <Text style={styles.icon}>🗑️</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.editButton]}>
                    <Text style={styles.icon}>✏️</Text>
                </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        width: 300,
        backgroundColor: '#fff',
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: {
        width: 0,
        height: 2,
        },
        marginBottom : 20,
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        overflow: 'hidden',
    },
    cardHeader: {
        backgroundColor: '#1E293B',
        padding: 20,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        alignItems: 'center',
    },
    cardHeaderTitle: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    cardBody: {
        padding: 20,
    },
    section: {
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    sectionContent: {
        fontSize: 16,
        color: '#A0AEC0',
    },
    statusBadge: {
        backgroundColor: '#2D936C',
        borderRadius: 20,
        paddingVertical: 5,
        paddingHorizontal: 15,
        alignSelf: 'flex-start',
    },
    statusText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    actionButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    actionButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
        shadowColor: '#000',
        shadowOffset: {
        width: 0,
        height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 2.62,
        elevation: 4,
    },
    deleteButton: {
        backgroundColor: '#E53E3E',
    },
    editButton: {
        backgroundColor: '#ECC94B',
    },
    icon: {
        fontSize: 24,
    },
});