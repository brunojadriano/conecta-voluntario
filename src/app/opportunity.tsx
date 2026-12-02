import { Redirect, router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { Button, vacancies } from "../components/Controls";
import { FormPage, Header, ui } from "../components/Layout";
import useSession from "../contexts/session/useSession";

export default function OpportunityDetailsScreen() {
    const { id } = useLocalSearchParams<{ id?: string }>();
    const { user, users, opportunities, interests, expressInterest } =
        useSession();
    const opportunity = opportunities.find((item) => item.id === id);
    if (!opportunity) return <Redirect href="/opportunities" />;
    const organization = users.find(
        (person) => person.id === opportunity.organizationId,
    );
    const interested = interests.some(
        (item) => item.opportunityId === id && item.volunteerId === user?.id,
    );

    return (
        <FormPage>
            <Header
                onBack={() => {
                    if (router.canGoBack()) {
                        router.back();
                    } else {
                        router.dismissTo("/opportunities");
                    }
                }}
            />
            <View style={ui.content}>
                <View style={ui.greeting}>
                    <Text style={ui.muted}>{organization?.name ?? ""}</Text>
                    <Text accessibilityRole="header" style={ui.heading}>
                        {opportunity.title}
                    </Text>
                </View>
                <View style={ui.card}>
                    <Text style={ui.title}>Sobre a oportunidade</Text>
                    <Text style={ui.body}>{opportunity.description}</Text>
                    <Text style={ui.label}>
                        {vacancies(opportunity.volunteersNeeded)}
                    </Text>
                    <View style={ui.divider} />
                    <View style={ui.greeting}>
                        <Text style={ui.label}>Contato da organização</Text>
                        <Text selectable style={ui.body}>
                            {opportunity.contact}
                        </Text>
                    </View>
                </View>
                <Button
                    title={
                        interested ? "Interesse registrado" : "Tenho interesse"
                    }
                    disabled={interested}
                    onPress={() => expressInterest(opportunity.id)}
                />
                {interested && (
                    <Text accessibilityLiveRegion="polite" style={ui.muted}>
                        Seu interesse foi registrado. A organização já pode
                        consultar seu contato.
                    </Text>
                )}
            </View>
        </FormPage>
    );
}
