import React from "react";
import { View, Button, Text } from "react-native";
import { useClerkAuth } from "../services/authService";

export default function LoginScreen() {
    const { loginWithGoogle } = useClerkAuth();

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 22, marginBottom: 20 }}>TODO App</Text>
            <Button title="Login with Google" onPress={loginWithGoogle} />
        </View>
    );
}
