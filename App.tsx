import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import SessionProvider from "./src/contexts/session/SessionProvider";
import useSession from "./src/contexts/session/useSession";

function SessionNavigator() {
    const { user } = useSession();
    const role = user?.role;

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={!role}>
                <Stack.Screen name="index" options={{ title: "Entrar" }} />
                <Stack.Screen
                    name="register"
                    options={{ title: "Criar conta" }}
                />
            </Stack.Protected>

            <Stack.Protected guard={role === "VOLUNTEER"}>
                <Stack.Screen
                    name="opportunities"
                    options={{ title: "Oportunidades" }}
                />
                <Stack.Screen
                    name="opportunity"
                    options={{ title: "Detalhes da oportunidade" }}
                />
                <Stack.Screen
                    name="my-interests"
                    options={{ title: "Meus interesses" }}
                />
            </Stack.Protected>

            <Stack.Protected guard={role === "ORGANIZATION"}>
                <Stack.Screen
                    name="my-opportunities"
                    options={{ title: "Minhas oportunidades" }}
                />
                <Stack.Screen
                    name="create-opportunity"
                    options={{ title: "Nova oportunidade" }}
                />
            </Stack.Protected>
        </Stack>
    );
}

export default function App() {
    return (
        <SessionProvider>
            <StatusBar style="light" />
            <SessionNavigator />
        </SessionProvider>
    );
}
