import List from "@/components/list/list";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

export default function BirdOrdersScreen() {
	return (
		<ThemedSafeView>
			<ThemedText variant="heading">
				{MESSAGES.birdOrders.titles.index}
			</ThemedText>
			<List table="birdOrders" />
		</ThemedSafeView>
	);
}
