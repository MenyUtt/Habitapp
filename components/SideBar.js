import { createDrawerNavigator, DrawerContentScrollView, DrawerItem, DrawerItemList } from "@react-navigation/drawer";
import { Image, Text, StyleSheet, View } from "react-native";

const Drawer = createDrawerNavigator()
const icon = require("../assets/logo.jpg")

export default function SideBar(props) {

    return (
        <DrawerContentScrollView {...props} style={styles.sideBar}>
            <View style={styles.logoContainer}>
                <Image source={icon} style={styles.image} />
            </View>
            <DrawerItemList {...props}/>
            <DrawerItem
                label={"Inicio"}
                onPress={() => props.navigation.navigate('Home')}
            />
            <DrawerItem
                label={"Perfil"}
                onPress={() => props.navigation.navigate('Profile')}
            />
            <DrawerItem
                label={"cuartos"}
                onPress={() => props.navigation.navigate('Rooms')}
            />
            <DrawerItem
                label={"reservaciones"}
                onPress={() => props.navigation.navigate('Reservations')}
            />
            <DrawerItem
                label={"etiquetas"}
                onPress={() => props.navigation.navigate('Tags')}
            />
            <DrawerItem
                label={"accesoslog"}
                onPress={() => props.navigation.navigate('Accesslog')}
            />
            <DrawerItem
                label={"servicios"}
                onPress={() => props.navigation.navigate('Services')}
            />
        </DrawerContentScrollView>
    );
}


const styles = StyleSheet.create({
    sideBar : {
        backgroundColor: '#081428ff'
    },
    logoContainer : {
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
    },
    image : {
        width: 200,
        height: 200,
    }
})