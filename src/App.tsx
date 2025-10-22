import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../src/screens/Home";
import Portfolio from "./screens/Portfolio";
import SignIn from "../src/screens/SignIn";
import SignUp from "../src/screens/Signup";
import FavoritesScreen from "./screens/Orders";
import ProfileScreen from "../src/screens/ProfileScreen";
import Header from "./screens/Header";
import Icon from "react-native-vector-icons/Ionicons";
import { Provider } from "react-redux";
import { store } from "./store/store";

export type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        // header: false,
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#c7d2fe",
        tabBarStyle: {
          backgroundColor: "#4f46e5",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
        },
        tabBarLabelStyle: { fontSize: 13, fontWeight: "600" },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = "";

          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              break;
            case "Portfolio":
              iconName = focused ? "stats-chart" : "stats-chart-outline";
              break;
            case "Orders":
              iconName = focused ? "swap-horizontal" : "swap-horizontal-outline";
              break;
            case "Profile":
              iconName = focused ? "person" : "person-outline";
              break;
          }

          return <Icon name={iconName} size={focused ? 28 : 24} color={color} />;
        }

      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Portfolio" component={Portfolio} />
      <Tab.Screen name="Orders" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="SignIn">
          <Stack.Screen
            name="SignIn"
            component={SignIn}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SignUp"
            component={SignUp}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Main"
            component={Tabs}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>

  );
}
