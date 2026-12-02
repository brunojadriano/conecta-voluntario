import { router } from "expo-router";
import { Text, View } from "react-native";
import type { Opportunity } from "../types";
import { Button, vacancies } from "./Controls";
import { ui } from "./Layout";

type Props = {
    opportunity: Opportunity;
    organizationName?: string;
};

export default function OpportunityCard({
    opportunity,
    organizationName,
}: Props) {
    return (
        <View style={ui.card}>
            <View style={ui.greeting}>
                <Text style={ui.muted}>{organizationName}</Text>
                <Text style={ui.title}>{opportunity.title}</Text>
            </View>
            <Text style={ui.body}>
                {vacancies(opportunity.volunteersNeeded)}
            </Text>
            <Button
                secondary
                title="Ver detalhes"
                onPress={() =>
                    router.push({
                        pathname: "/opportunity",
                        params: { id: opportunity.id },
                    })
                }
            />
        </View>
    );
}
