import { router } from "expo-router";
import { FlatList, Text, View } from "react-native";
import { Button, vacancies } from "../components/Controls";
import { Header, Page, ui } from "../components/Layout";
import type { Opportunity, User } from "../types";

type Props = {
    user: User;
    opportunities: Opportunity[];
    users: User[];
    onLogout: () => void;
};

export function OpportunitiesScreen({
    user,
    opportunities,
    users,
    onLogout,
}: Props) {
    return (
        <Page>
            <Header onLogout={onLogout} />
            <FlatList
                data={opportunities}
                keyExtractor={(item) => item.id}
                contentContainerStyle={ui.content}
                ListHeaderComponent={
                    <View style={ui.greeting}>
                        <Text style={ui.muted}>Olá, {user.name}!</Text>
                        <Text style={ui.heading} accessibilityRole="header">
                            Oportunidades
                        </Text>
                    </View>
                }
                ListEmptyComponent={
                    <Text style={ui.muted}>
                        Nenhuma oportunidade disponível no momento.
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={ui.card}>
                        <View style={ui.greeting}>
                            <Text style={ui.muted}>
                                {
                                    users.find(
                                        (person) =>
                                            person.id === item.organizationId,
                                    )?.name
                                }
                            </Text>
                            <Text style={ui.title}>{item.title}</Text>
                        </View>
                        <Text style={ui.body}>
                            {vacancies(item.volunteersNeeded)}
                        </Text>
                        <Button
                            secondary
                            title="Ver detalhes"
                            onPress={() =>
                                router.push({
                                    pathname: "/opportunity",
                                    params: { id: item.id },
                                })
                            }
                        />
                    </View>
                )}
            />
        </Page>
    );
}
