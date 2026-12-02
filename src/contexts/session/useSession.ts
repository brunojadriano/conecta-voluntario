import { useContext } from "react";
import { SessionContext } from "./SessionContext";

export default function useSession() {
    const session = useContext(SessionContext);
    if (session === null) {
        throw new Error("useSession deve ser usado dentro de SessionProvider.");
    }
    return session;
}
