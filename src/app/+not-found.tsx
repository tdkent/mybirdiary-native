import { useRouter } from "expo-router";
import { View } from "react-native";
import ThemedButton from "@/components/ui/themed-button";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";

export default function NotFoundScreen() {
	const router = useRouter();

	return (
		<ThemedSafeView>
			<ThemedText variant="heading">Not Found</ThemedText>
			<ThemedText>Sorry, this page doesn't exist.</ThemedText>

			<View className="my-6">
				{router.canGoBack() ? (
					<ThemedButton label="Go Back" onPress={() => router.back()} />
				) : (
					<ThemedButton label="Go Home" isLink href="/" />
				)}
			</View>
		</ThemedSafeView>
	);
}
