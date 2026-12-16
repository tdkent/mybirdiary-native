import * as z from "zod";
import { BIRD_COMMON_NAMES } from "@/constants/data";
import { MESSAGES } from "@/constants/messages";
import { UI } from "@/constants/ui";
import { getEndOfToday, getOneYearAgoStartOfDay } from "@/utils/dates";

export const SightingBird = z.preprocess(
	(val: string) => val.trim(),
	z.enum(BIRD_COMMON_NAMES, MESSAGES.sightings.errors.invalidBird),
);

export const SightingDate = z
	.date()
	.refine(
		(date) => date >= getOneYearAgoStartOfDay() && date <= getEndOfToday(),
		{
			error: MESSAGES.sightings.errors.invalidDate,
		},
	);

const SightingNote = z
	.string()
	.max(UI.validation.notesCharLimit, MESSAGES.sightings.errors.notesTooLong);

export const SightingSchema = z.object({
	commonName: SightingBird,
	date: SightingDate,
	notes: SightingNote,
});
