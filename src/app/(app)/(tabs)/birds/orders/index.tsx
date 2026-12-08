import List from "@/components/list/list";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";

export default function BirdOrdersScreen() {
	return (
		<ThemedSafeView>
			<ThemedText variant="heading">Bird Orders</ThemedText>
			<List table="birdOrders" />
		</ThemedSafeView>
	);
}
