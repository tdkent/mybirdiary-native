import { Link } from "expo-router";
import AuthForm from "@/components/forms/auth-form";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

export default function RegisterScreen() {
	return (
		<ThemedSafeView>
			<ThemedText variant="heading">{MESSAGES.auth.titles.register}</ThemedText>
			<AuthForm />

			<ThemedText>
				{MESSAGES.auth.links.haveAccount}{" "}
				<Link href="/login">{MESSAGES.auth.links.signIn}</Link>
			</ThemedText>
		</ThemedSafeView>
	);
}
