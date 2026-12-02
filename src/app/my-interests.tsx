import { router } from "expo-router";
import { FlatList, Text, View } from "react-native";
import { Header, Page, ui } from "../components/Layout";
import OpportunityCard from "../components/OpportunityCard";
import useSession from "../contexts/session/useSession";

export default function MyInterestsScreen() {
    const { user, users, opportunities, interests } = useSession();
    if (user?.role !== "VOLUNTEER") return null;

    const interestedIds = new Set(
        interests
            .filter((interest) => interest.volunteerId === user.id)
            .map((interest) => interest.opportunityId),
    );
    const myOpportunities = opportunities.filter((opportunity) =>
        interestedIds.has(opportunity.id),
    );

    return (
        <Page>
            <Header onBack={() => router.dismissTo("/opportunities")} />
            <FlatList
                data={myOpportunities}
                keyExtractor={(item) => item.id}
                contentContainerStyle={ui.content}
                ListHeaderComponent={
                    <Text style={ui.heading} accessibilityRole="header">
                        Meus interesses
                    </Text>
                }
                ListEmptyComponent={
                    <View style={ui.card}>
                        <Text style={ui.body}>
                            Você ainda não demonstrou interesse em nenhuma
                            oportunidade.
                        </Text>
                    </View>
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
