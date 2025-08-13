import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import CallbackScreen from './screens/Callback';
import HomeScreen from './screens/HomeScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { DrawerNavigator } from './components/DrawerNavigator';

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: ['hotelesapp://'], // El scheme de tu app.json
  config: {
    screens: {
      // Esto le dice a la app que la ruta 'callback' debe mostrar CallbackScreen
      Callback: 'callback',
      Login: 'login'
    },
  },
};


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Splash' screenOptions={{ headerShown: false}} linking={linking} >
        <Stack.Screen name="Splash" component={SplashScreen}/>
        <Stack.Screen name="Login" component={LoginScreen}/>
        <Stack.Screen name="callback" component={CallbackScreen}/>
        <Stack.Screen name="MainApp" component={DrawerNavigator}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

