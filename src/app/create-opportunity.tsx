import { useSession } from "../../App";
import { CreateOpportunityScreen } from "../screens/CreateOpportunityScreen";

export default function CreateOpportunityRoute() {
    const { publish } = useSession();
    return <CreateOpportunityScreen onPublish={publish} />;
}
