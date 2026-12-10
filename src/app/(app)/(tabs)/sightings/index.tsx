import List from "@/components/list/list";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";
import { useUser } from "@/hooks/use-user";

export default function SightingsScreen() {
	const user = useUser();

	return (
		<ThemedSafeView>
			<ThemedText variant="heading">
				{MESSAGES.sightings.titles.index}
			</ThemedText>
			<List table="sightings" userId={user.$id} />
		</ThemedSafeView>
	);
}
