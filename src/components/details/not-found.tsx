import { View } from "react-native";
import GoBackButton from "@/components/common/go-back-button";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

export default function NotFound() {
	return (
		<View>
			<ThemedText>{MESSAGES.common.errors.rowNotFound}</ThemedText>
			<GoBackButton />
		</View>
	);
}
