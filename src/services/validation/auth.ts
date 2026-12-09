import * as z from "zod";
import { MESSAGES } from "@/constants/messages";

export const AuthSchema = z.object({
	email: z.email(MESSAGES.auth.errors.invalidEmail),
	password: z
		.string()
		.min(8, MESSAGES.auth.errors.passwordTooShort)
		.max(128, MESSAGES.auth.errors.passwordTooLong),
});
