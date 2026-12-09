import { useLocalSearchParams } from "expo-router";
import Details from "@/components/details/details";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import { MESSAGES } from "@/constants/messages";
import { useAuth } from "@/hooks/use-auth";

export default function SightingDetailsScreen() {
	const { id } = useLocalSearchParams();
	const { user } = useAuth();

	if (!user) throw new Error(MESSAGES.auth.errors.authError);

	if (typeof id !== "string")
		throw new Error(MESSAGES.common.errors.invalidRouteParam);

	return (
		<ThemedSafeView>
			<Details table="sightings" userId={user.$id} rowId={id} />
		</ThemedSafeView>
	);
}
