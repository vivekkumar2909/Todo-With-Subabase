import React from "react";
import { ClerkProvider } from "@clerk/clerk-expo";
import AppNavigator from "./src/navigation/AppNavigator";
import { AuthProvider } from "./src/context/AuthContext";

export default function App() {
    return (
        <ClerkProvider publishableKey="YOUR_CLERK_PUBLISHABLE_KEY">
            <AuthProvider>
                <AppNavigator />
            </AuthProvider>
        </ClerkProvider>
    );
}
