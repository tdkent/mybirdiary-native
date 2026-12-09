import List from "@/components/list/list";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

export default function BirdFamiliesScreen() {
	return (
		<ThemedSafeView>
			<ThemedText variant="heading">
				{MESSAGES.birdFamilies.titles.index}
			</ThemedText>
			<List table="birdFamilies" />
		</ThemedSafeView>
	);
}
