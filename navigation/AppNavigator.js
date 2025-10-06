import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import MapScreen from "../screens/MapScreen"; // ✅ check this line
import ClientDetailsScreen from "../screens/ClientDetailsScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Map" component={MapScreen} /> 
        <Stack.Screen name="ClientDetails" component={ClientDetailsScreen} options={{ title: "Client Details" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
