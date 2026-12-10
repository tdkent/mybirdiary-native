import { useLocalSearchParams } from "expo-router";
import Details from "@/components/details/details";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import { MESSAGES } from "@/constants/messages";

export default function BirdOrderDetailsScreen() {
	const { id } = useLocalSearchParams();

	if (typeof id !== "string")
		throw new Error(MESSAGES.common.errors.invalidRouteParam);

	return (
		<ThemedSafeView>
			<Details table="birdOrders" rowId={id} />
		</ThemedSafeView>
	);
}
