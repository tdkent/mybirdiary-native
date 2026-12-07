import * as z from "zod";
import { ERROR_MESSAGES } from "@/constants/messages";

export const AuthSchema = z.object({
	email: z.email(ERROR_MESSAGES.INVALID_EMAIL),
	password: z
		.string()
		.min(8, ERROR_MESSAGES.PASSWORD_LENGTH_SHORT)
		.max(128, ERROR_MESSAGES.PASSWORD_LENGTH_LONG),
});
