import { router, useCanGoBack } from "expo-router";
import { View } from "react-native";
import ThemedButton from "@/components/ui/themed-button";
import { MESSAGES } from "@/constants/messages";

export default function GoBackButton() {
	const canGoBack = useCanGoBack();

	return (
		<View>
			{canGoBack ? (
				<ThemedButton
					label={MESSAGES.common.actions.back}
					onPress={() => router.back()}
				/>
			) : (
				<ThemedButton label={MESSAGES.common.actions.home} isLink href="/" />
			)}
		</View>
	);
}
