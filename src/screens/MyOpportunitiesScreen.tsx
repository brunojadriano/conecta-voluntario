import { useState } from "react";
import { router } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Button, vacancies } from "../components/Controls";
import { Header, Page, ui } from "../components/Layout";
import type { Interest, Opportunity, User } from "../types";

type Props = {
    user: User;
    opportunities: Opportunity[];
    users: User[];
    interests: Interest[];
    onLogout: () => void;
};

export function MyOpportunitiesScreen({
    user,
    opportunities,
    users,
    interests,
    onLogout,
}: Props) {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <Page>
            <Header onLogout={onLogout} />
            <FlatList
                data={opportunities.filter(
                    (item) => item.organizationId === user.id,
                )}
                keyExtractor={(item) => item.id}
                contentContainerStyle={ui.content}
                ListHeaderComponent={
                    <View style={styles.listHeader}>
                        <View style={ui.greeting}>
                            <Text style={ui.muted}>Olá, {user.name}!</Text>
                            <Text style={ui.heading} accessibilityRole="header">
                                Minhas oportunidades
                            </Text>
                        </View>
                        <Button
                            title="Nova oportunidade"
                            onPress={() => router.push("/create-opportunity")}
                        />
                    </View>
                }
                ListEmptyComponent={
                    <View style={ui.card}>
                        <Text style={ui.body}>
                            Você ainda não publicou oportunidades.
                        </Text>
                    </View>
                }
                renderItem={({ item }) => {
                    const matches = interests.filter(
                        (interest) => interest.opportunityId === item.id,
                    );
                    const expanded = expandedId === item.id;
                    const count = matches.length;
                    return (
                        <View style={ui.card}>
                            <Text style={ui.title}>{item.title}</Text>
                            <Text style={ui.muted}>
                                {vacancies(item.volunteersNeeded)}
                            </Text>
                            <Button
                                secondary
                                expanded={expanded}
                                title={`${expanded ? "Ocultar" : "Ver"} interessados (${count})`}
                                onPress={() =>
                                    setExpandedId(expanded ? null : item.id)
                                }
                            />
                            {expanded && (
                                <View style={styles.contacts}>
                                    <View style={ui.divider} />
                                    {count === 0 && (
                                        <Text style={ui.muted}>
                                            Ainda não há voluntários
                                            interessados.
                                        </Text>
                                    )}
                                    {matches.map((interest) => {
                                        const person = users.find(
                                            (candidate) =>
                                                candidate.id ===
                                                interest.volunteerId,
                                        );
                                        return (
                                            person && (
                                                <View
                                                    key={person.id}
                                                    style={ui.greeting}
                                                >
                                                    <Text style={ui.label}>
                                                        {person.name}
                                                    </Text>
                                                    <Text
                                                        selectable
                                                        style={ui.body}
                                                    >
                                                        {person.email}
                                                    </Text>
                                                    <Text
                                                        selectable
                                                        style={ui.body}
                                                    >
                                                        {person.phone}
                                                    </Text>
                                                </View>
                                            )
                                        );
                                    })}
                                </View>
                            )}
                        </View>
                    );
                }}
            />
        </Page>
    );
}

const styles = StyleSheet.create({
    listHeader: { gap: 16 },
    contacts: { gap: 12 },
});
