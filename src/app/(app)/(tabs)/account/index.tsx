import { View } from "react-native";
import ThemedButton from "@/components/ui/themed-button";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";
import { useAuth } from "@/hooks/use-auth";

export default function AccountScreen() {
	const { isLoading, logoutError, logout } = useAuth();
	return (
		<ThemedSafeView>
			<ThemedText variant="heading">{MESSAGES.account.titles.index}</ThemedText>
			<ThemedText>{MESSAGES.account.body}</ThemedText>

			<View>
				<ThemedButton
					disabled={isLoading}
					label={MESSAGES.account.actions.logout}
					onPress={logout}
				/>
				{logoutError && (
					<ThemedText testId="logout-error">{logoutError}</ThemedText>
				)}
			</View>
		</ThemedSafeView>
	);
}
