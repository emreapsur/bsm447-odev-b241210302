import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { FontAwesome5 } from '@expo/vector-icons';
import ListeEkrani from './src/screens/ListeEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';
import DetayEkrani from './src/screens/DetayEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function Sekmeler() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="chess" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="star" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function Menu({ navigation }) {
  const git = (sayfa) => {
    navigation.navigate('Ana', { screen: sayfa });
    navigation.closeDrawer();
  };

  return (
    <DrawerContentScrollView>
      <DrawerItem label="Liste" onPress={() => git('Liste')} />
      <DrawerItem label="Kaydedilenler" onPress={() => git('Kaydedilenler')} />
    </DrawerContentScrollView>
  );
}

function Cekmece() {
  return (
    <Drawer.Navigator drawerContent={(props) => <Menu {...props} />}>
      <Drawer.Screen
        name="Ana"
        component={Sekmeler}
        options={{ title: 'Bullet Liderleri' }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Cekmece"
          component={Cekmece}
          options={{ headerShown: false, title: 'Geri' }}
        />
        <Stack.Screen name="Detay" component={DetayEkrani} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
