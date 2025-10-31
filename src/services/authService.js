import * as AuthSession from "expo-auth-session";
import { useAuth } from "@clerk/clerk-expo";

export const useClerkAuth = () => {
    const { signIn, signOut } = useAuth();

    const loginWithGoogle = async () => {
        try {
            await signIn.create({ strategy: "oauth_google" });
        } catch (e) {
            console.log("Login error", e);
        }
    };

    return { loginWithGoogle, signOut };
};
