import type { ErrorBoundaryProps } from "expo-router";
import { View } from "react-native";
import GoBackButton from "@/components/common/go-back-button";
import ThemedButton from "@/components/ui/themed-button";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

export default function ScreenErrorBoundary({
	error,
	retry,
}: ErrorBoundaryProps) {
	const errorMsg =
		error instanceof Error ? error.message : MESSAGES.common.errors.unknown;

	return (
		<ThemedSafeView>
			<ThemedText>{MESSAGES.errorBoundary.titles.index}</ThemedText>
			<ThemedText>{errorMsg}</ThemedText>
			<View className="flex flex-row gap-4 my-4">
				<GoBackButton />
				<ThemedButton
					onPress={retry}
					label={MESSAGES.errorBoundary.actions.retry}
				/>
			</View>
		</ThemedSafeView>
	);
}
