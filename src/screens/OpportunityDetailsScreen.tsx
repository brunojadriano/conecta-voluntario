import { router } from "expo-router";
import { Text, View } from "react-native";
import { Button, vacancies } from "../components/Controls";
import { FormPage, Header, ui } from "../components/Layout";
import type { Opportunity } from "../types";

type Props = {
    opportunity: Opportunity;
    organization: string;
    interested: boolean;
    onInterest: () => void;
};

export function OpportunityDetailsScreen({
    opportunity,
    organization,
    interested,
    onInterest,
}: Props) {
    return (
        <FormPage>
            <Header onBack={() => router.dismissTo("/opportunities")} />
            <View style={ui.content}>
                <View style={ui.greeting}>
                    <Text style={ui.muted}>{organization}</Text>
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
                    onPress={onInterest}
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
