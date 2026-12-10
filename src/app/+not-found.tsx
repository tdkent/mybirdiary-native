import GoBackButton from "@/components/common/go-back-button";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

export default function NotFoundScreen() {
	return (
		<ThemedSafeView>
			<ThemedText variant="heading">
				{MESSAGES.notFound.titles.index}
			</ThemedText>
			<ThemedText>{MESSAGES.notFound.body}</ThemedText>
			<GoBackButton />
		</ThemedSafeView>
	);
}
