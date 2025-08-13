import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function CardTags({tag, navigation}){

    const {id, type, description, tags} = tag

    return (
        <View style={styles.cardContainer}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardHeaderTitle}>{id}</Text>
            </View>
            <View style={styles.cardBody}>
                <View style={styles.section}>
                <Text style={styles.sectionTitle}>Type Room</Text>
                <Text style={styles.sectionContent}>{type}</Text>
                </View>
                <View style={styles.section}>
                <Text style={styles.sectionTitle}>description</Text>
                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{description}</Text>
                </View>
                </View>

                <View style={styles.actionButtonsContainer}>
                <TouchableOpacity 
                    style={[styles.actionButton, styles.editButton]}
                    onPress={() => navigation.na}
                >
                    <Text style={styles.icon}>Tags</Text>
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
        backgroundColor: '#ffffffff',
        borderRadius: 20,
        paddingVertical: 5,
        paddingHorizontal: 15,
        alignSelf: 'flex-start',
        color : '#717171ff'
    },
    statusText: {
        color : '#717171ff',
        fontWeight: 'bold',
    },
    actionButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 20,
    },
    actionButton: {
        width: 100,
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
        backgroundColor: '#008111ff',
    },
    icon: {
        fontSize: 30,
        color : "white"
    },
});