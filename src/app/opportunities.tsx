import { router } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Button } from "../components/Controls";
import { Header, Page, ui } from "../components/Layout";
import OpportunityCard from "../components/OpportunityCard";
import useSession from "../contexts/session/useSession";

export default function OpportunitiesScreen() {
    const { user, users, opportunities, logout } = useSession();
    if (!user) return null;

    return (
        <Page>
            <Header onLogout={logout} />
            <FlatList
                data={opportunities}
                keyExtractor={(item) => item.id}
                contentContainerStyle={ui.content}
                ListHeaderComponent={
                    <View style={styles.listHeader}>
                        <View style={ui.greeting}>
                            <Text style={ui.muted}>Olá, {user.name}!</Text>
                            <Text style={ui.heading} accessibilityRole="header">
                                Oportunidades
                            </Text>
                        </View>
                        <Button
                            secondary
                            title="Meus interesses"
                            onPress={() => router.push("/my-interests")}
                        />
                    </View>
                }
                ListEmptyComponent={
                    <Text style={ui.muted}>
                        Nenhuma oportunidade disponível no momento.
                    </Text>
                }
                renderItem={({ item }) => (
                    <OpportunityCard
                        opportunity={item}
                        organizationName={
                            users.find(
                                (person) => person.id === item.organizationId,
                            )?.name
                        }
                    />
                )}
            />
        </Page>
    );
}

const styles = StyleSheet.create({
    listHeader: { gap: 16 },
});
