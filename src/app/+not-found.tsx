import { useRouter } from "expo-router";
import { View } from "react-native";
import ThemedButton from "@/components/ui/themed-button";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

export default function NotFoundScreen() {
	const router = useRouter();

	return (
		<ThemedSafeView>
			<ThemedText variant="heading">
				{MESSAGES.notFound.titles.index}
			</ThemedText>
			<ThemedText>{MESSAGES.notFound.body}</ThemedText>

			<View className="my-6">
				{router.canGoBack() ? (
					<ThemedButton
						label={MESSAGES.notFound.actions.back}
						onPress={() => router.back()}
					/>
				) : (
					<ThemedButton
						label={MESSAGES.notFound.actions.home}
						isLink
						href="/"
					/>
				)}
			</View>
		</ThemedSafeView>
	);
}
