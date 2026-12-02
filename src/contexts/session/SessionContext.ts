import { createContext } from "react";
import type { Interest, Opportunity, User } from "../../types";

interface SessionContextValue {
    user: User | null;
    users: User[];
    opportunities: Opportunity[];
    interests: Interest[];
    login: (email: string, password: string) => boolean;
    logout: () => void;
    register: (draft: Omit<User, "id">) => boolean;
    publish: (draft: Omit<Opportunity, "id" | "organizationId">) => void;
    expressInterest: (opportunityId: string) => void;
}

export const SessionContext = createContext<SessionContextValue | null>(null);
