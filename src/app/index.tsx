import { useLocalSearchParams } from "expo-router";
import useSession from "../contexts/session/useSession";
import { LoginScreen } from "../screens/LoginScreen";

export default function LoginRoute() {
    const { login } = useSession();
    const { registered } = useLocalSearchParams<{ registered?: string }>();
    return <LoginScreen onLogin={login} registered={registered === "1"} />;
}
