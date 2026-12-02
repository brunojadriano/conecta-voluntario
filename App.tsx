import { createContext, useContext, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
    initialInterests,
    initialOpportunities,
    initialUsers,
} from "./src/data/mock";
import type { Interest, Opportunity, User } from "./src/types";

function useSessionState() {
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [opportunities, setOpportunities] =
        useState<Opportunity[]>(initialOpportunities);
    const [interests, setInterests] = useState<Interest[]>(initialInterests);
    const [user, setUser] = useState<User | null>(null);

    function login(email: string, password: string) {
        const normalized = email.trim().toLowerCase();
        const match = users.find(
            (person) =>
                person.email === normalized && person.password === password,
        );
        if (match) setUser(match);
        return Boolean(match);
    }

    function register(draft: Omit<User, "id">) {
        if (users.some((person) => person.email === draft.email)) return false;
        setUsers((current) => [
            ...current,
            { ...draft, id: `user-${current.length + 1}` },
        ]);
        return true;
    }

    function publish(draft: Omit<Opportunity, "id" | "organizationId">) {
        if (user?.role !== "ORGANIZATION") return;
        setOpportunities((current) => [
            {
                ...draft,
                id: `opp-${current.length + 1}`,
                organizationId: user.id,
            },
            ...current,
        ]);
    }

    function expressInterest(opportunityId: string) {
        if (user?.role !== "VOLUNTEER") return;
        setInterests((current) => {
            if (
                current.some(
                    (item) =>
                        item.opportunityId === opportunityId &&
                        item.volunteerId === user.id,
                )
            )
                return current;
            return [
                ...current,
                {
                    id: `interest-${current.length + 1}`,
                    opportunityId,
                    volunteerId: user.id,
                },
            ];
        });
    }

    return {
        user,
        users,
        opportunities,
        interests,
        login,
        logout: () => setUser(null),
        register,
        publish,
        expressInterest,
    };
}

const SessionContext = createContext<ReturnType<typeof useSessionState> | null>(
    null,
);

export function useSession() {
    const session = useContext(SessionContext);
    if (!session) throw new Error("Session provider is missing.");
    return session;
}

export default function App() {
    const session = useSessionState();
    const role = session.user?.role;
    return (
        <SessionContext.Provider value={session}>
            <StatusBar style="light" />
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
        </SessionContext.Provider>
    );
}
