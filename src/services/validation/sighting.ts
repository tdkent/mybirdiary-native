import * as z from "zod";
import { MESSAGES } from "@/constants/messages";
import { VALIDATION } from "@/constants/validation";
import { getEndOfToday, getOneYearAgoStartOfDay } from "@/utils/dates";

export const SightingDate = z
	.date()
	.refine(
		(date) => date >= getOneYearAgoStartOfDay() && date <= getEndOfToday(),
		{
			error: MESSAGES.sightings.errors.invalidDate,
		},
	);

export const SightingSchema = z.object({
	commonName: z.string().min(1, MESSAGES.sightings.errors.nameRequired),
	date: SightingDate,
	notes: z
		.string()
		.max(VALIDATION.NOTES_CHAR_LIMIT, MESSAGES.sightings.errors.notesTooLong),
});
