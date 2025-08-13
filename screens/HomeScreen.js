import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import CardInfo from "../components/CardInfo";

const iconRooms = require("../assets/cama.png")

export default function HomeScreen({navigation}) {

    return(
            <View style={styles.container}>
                <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
                </TouchableOpacity>
                <View>
                    <CardInfo title="Rooms" image={iconRooms} count={32} />
                </View>
                <View>
                    <CardInfo title="Reservations" image={iconRooms} count={32} />
                </View>
                <View>
                    <CardInfo title="Tags" image={iconRooms} count={32} />
                </View>
            </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, paddingTop: 50, paddingHorizontal: 20,
  },
  menuButton: {
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
  },
  cardContainer : {
    marginTop : 20
  }
});