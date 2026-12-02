import { useState, type PropsWithChildren } from "react";
import {
    initialInterests,
    initialOpportunities,
    initialUsers,
} from "../../data/mock";
import type { Interest, Opportunity, User } from "../../types";
import { SessionContext } from "./SessionContext";

export default function SessionProvider({ children }: PropsWithChildren) {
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

    return (
        <SessionContext.Provider
            value={{
                user,
                users,
                opportunities,
                interests,
                login,
                logout: () => setUser(null),
                register,
                publish,
                expressInterest,
            }}
        >
            {children}
        </SessionContext.Provider>
    );
}
