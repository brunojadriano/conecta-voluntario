import useSession from "../contexts/session/useSession";
import { MyOpportunitiesScreen } from "../screens/MyOpportunitiesScreen";

export default function MyOpportunitiesRoute() {
    const { user, users, opportunities, interests, logout } = useSession();
    return (
        user && (
            <MyOpportunitiesScreen
                user={user}
                users={users}
                opportunities={opportunities}
                interests={interests}
                onLogout={logout}
            />
        )
    );
}
