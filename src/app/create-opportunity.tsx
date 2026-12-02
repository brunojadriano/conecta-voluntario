import useSession from "../contexts/session/useSession";
import { CreateOpportunityScreen } from "../screens/CreateOpportunityScreen";

export default function CreateOpportunityRoute() {
    const { publish } = useSession();
    return <CreateOpportunityScreen onPublish={publish} />;
}
