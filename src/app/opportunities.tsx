import useSession from "../contexts/session/useSession";
import { OpportunitiesScreen } from "../screens/OpportunitiesScreen";

export default function OpportunitiesRoute() {
    const { user, users, opportunities, logout } = useSession();
    return (
        user && (
            <OpportunitiesScreen
                user={user}
                users={users}
                opportunities={opportunities}
                onLogout={logout}
            />
        )
    );
}
