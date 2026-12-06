import * as z from "zod";
import { ERROR_MESSAGES } from "@/constants/messages";
import { VALIDATION } from "@/constants/validation";
import { getEndOfToday, getOneYearAgoStartOfDay } from "@/utils/dates";

export const SightingDate = z
	.date()
	.refine(
		(date) => date >= getOneYearAgoStartOfDay() && date <= getEndOfToday(),
		{
			error: ERROR_MESSAGES.INVALID_DATE,
		},
	);

export const SightingSchema = z.object({
	commonName: z.string().min(1, ERROR_MESSAGES.SIGHTING_NAME_REQUIRED),
	date: SightingDate,
	notes: z
		.string()
		.min(0)
		.max(VALIDATION.NOTES_CHAR_LIMIT, ERROR_MESSAGES.SIGHTING_NOTES_LENGTH),
});
