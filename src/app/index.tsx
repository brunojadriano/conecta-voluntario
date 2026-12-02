import { useLocalSearchParams } from "expo-router";
import { useSession } from "../../App";
import { LoginScreen } from "../screens/LoginScreen";

export default function LoginRoute() {
    const { login } = useSession();
    const { registered } = useLocalSearchParams<{ registered?: string }>();
    return <LoginScreen onLogin={login} registered={registered === "1"} />;
}
