import List from "@/components/list/list";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";

export default function BirdFamiliesScreen() {
	return (
		<ThemedSafeView>
			<ThemedText variant="heading">Bird Families</ThemedText>
			<List table="birdFamilies" />
		</ThemedSafeView>
	);
}
