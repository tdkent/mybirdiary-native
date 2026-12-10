import List from "@/components/list/list";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";
import { useAuth } from "@/hooks/use-auth";

export default function SightingsScreen() {
	const { user } = useAuth();

	if (!user) throw new Error(MESSAGES.auth.errors.authError);

	return (
		<ThemedSafeView>
			<ThemedText variant="heading">
				{MESSAGES.sightings.titles.index}
			</ThemedText>
			<List table="sightings" userId={user.$id} />
		</ThemedSafeView>
	);
}
