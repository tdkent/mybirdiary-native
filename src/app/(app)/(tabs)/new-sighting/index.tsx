import SightingForm from "@/components/forms/sighting-form";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";
import { useAuth } from "@/hooks/use-auth";

export default function NewSightingScreen() {
	const { user } = useAuth();

	if (!user) throw new Error(MESSAGES.auth.errors.authError);

	return (
		<ThemedSafeView>
			<ThemedText variant="heading">{MESSAGES.sightings.titles.new}</ThemedText>
			<SightingForm userId={user.$id} />
		</ThemedSafeView>
	);
}
