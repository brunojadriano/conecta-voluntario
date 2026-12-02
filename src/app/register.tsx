import { useSession } from "../../App";
import { RegisterScreen } from "../screens/RegisterScreen";

export default function RegisterRoute() {
    const { register } = useSession();
    return <RegisterScreen onRegister={register} />;
}
