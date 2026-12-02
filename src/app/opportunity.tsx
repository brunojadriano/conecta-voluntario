import { Redirect, useLocalSearchParams } from "expo-router";
import useSession from "../contexts/session/useSession";
import { OpportunityDetailsScreen } from "../screens/OpportunityDetailsScreen";

export default function OpportunityRoute() {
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
        <OpportunityDetailsScreen
            opportunity={opportunity}
            organization={organization?.name ?? ""}
            interested={interested}
            onInterest={() => expressInterest(opportunity.id)}
        />
    );
}
