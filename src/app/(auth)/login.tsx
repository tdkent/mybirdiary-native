import { Link } from "expo-router";
import AuthForm from "@/components/forms/auth-form";
import ThemedSafeView from "@/components/ui/themed-safe-view";
import ThemedText from "@/components/ui/themed-text";
import { MESSAGES } from "@/constants/messages";

export default function LoginScreen() {
	return (
		<ThemedSafeView>
			<ThemedText variant="heading">{MESSAGES.auth.titles.login}</ThemedText>

			<AuthForm isLogin />

			<ThemedText>
				{MESSAGES.auth.links.noAccount}{" "}
				<Link href="/register">{MESSAGES.auth.links.signUp}</Link>
			</ThemedText>
		</ThemedSafeView>
	);
}
