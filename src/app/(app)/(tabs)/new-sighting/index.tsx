import SightingForm from "@/components/forms/sighting-form";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";
import { useUser } from "@/hooks/use-user";

export default function NewSightingScreen() {
	const user = useUser();

	return (
		<ThemedSafeView>
			<ThemedText variant="heading">{MESSAGES.sightings.titles.new}</ThemedText>
			<SightingForm userId={user.$id} />
		</ThemedSafeView>
	);
}
