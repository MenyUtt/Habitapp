import { createDrawerNavigator } from "@react-navigation/drawer";
import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import SideBar from "./SideBar";
import HomeScreen from "../screens/HomeScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import RoomsScreen from "../screens/RoomsScreen";
import ReservationScreen from "../screens/ReservationScreen";
import TagsScreen from "../screens/TagsScreen";
import AccesslogScreen from "../screens/AccesslogScreen";
import ServicesScreen from "../screens/ServicesScreen";

const Drawer = createDrawerNavigator();
const icon = require("../assets/logo.jpg")

export const  DrawerNavigator = () => {
    return (
        <>
            <Drawer.Navigator
                drawerContent={(props) => <SideBar {...props}/>}
                screenOptions={{
                    drawerActiveBackgroundColor: '#05deffff',
                    drawerInactiveBackgroundColor: '#081428ff',
                    drawerInactiveTintColor: '#ffffff',
                    drawerActiveTintColor: '#081428ff',
                }}
                initialRouteName="Dashboard"
            >
                <Drawer.Screen name="Dashboard" component={HomeScreen}/>
                <Drawer.Screen name="Profile" component={ProfileScreen}/>
                <Drawer.Screen name="Rooms" component={RoomsScreen}/>
                <Drawer.Screen name="Reservations" component={ReservationScreen}/>
                <Drawer.Screen name="Tags" component={TagsScreen} />
                <Drawer.Screen name="Accesslogs" component={AccesslogScreen} />
                <Drawer.Screen name="Services" component={ServicesScreen} />
            </Drawer.Navigator>
        </>
    )
}
const styles = StyleSheet.create({
    conteinerImage : {

    },
    image : {

    }
})