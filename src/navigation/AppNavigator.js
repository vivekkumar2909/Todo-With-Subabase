import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import TodoScreen from "../screens/TodoScreen";
import GroupScreen from "../screens/GroupScreen";
import { useAuthContext } from "../context/AuthContext";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const { user } = useAuthContext();

    return (
        <NavigationContainer>
            <Stack.Navigator>
                {!user ? (
                    <Stack.Screen name="Login" component={LoginScreen} />
                ) : (
                    <>
                        <Stack.Screen name="Groups" component={GroupScreen} />
                        <Stack.Screen name="Todos" component={TodoScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
