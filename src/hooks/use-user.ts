import { MESSAGES } from "@/constants/messages";
import { useAuth } from "@/hooks/use-auth";

export function useUser() {
	const { user } = useAuth();
	if (!user) throw new Error(MESSAGES.auth.errors.authError);
	return user;
}
