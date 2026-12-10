import { useLocalSearchParams } from "expo-router";
import Details from "@/components/details/details";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import { MESSAGES } from "@/constants/messages";
import { useUser } from "@/hooks/use-user";

export default function SightingDetailsScreen() {
	const { id } = useLocalSearchParams();
	const user = useUser();

	if (typeof id !== "string")
		throw new Error(MESSAGES.common.errors.invalidRouteParam);

	return (
		<ThemedSafeView>
			<Details table="sightings" userId={user.$id} rowId={id} />
		</ThemedSafeView>
	);
}
