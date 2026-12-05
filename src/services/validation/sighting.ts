import * as Yup from "yup";
import { ERROR_MESSAGES } from "@/constants/messages";
import { VALIDATION } from "@/constants/validation";
import { getEndOfToday, getOneYearAgoStartOfDay } from "@/utils/dates";

const CommonName = Yup.string().required(ERROR_MESSAGES.SIGHTING_NAME_REQUIRED);

export const SightingDate = Yup.date()
	.required(ERROR_MESSAGES.REQUIRED_DATE)
	.test(
		"date-in-range",
		ERROR_MESSAGES.INVALID_DATE,
		(value) =>
			!value ||
			(value >= getOneYearAgoStartOfDay() && value <= getEndOfToday()),
	);

const Notes = Yup.string().max(
	VALIDATION.NOTES_CHAR_LIMIT,
	ERROR_MESSAGES.SIGHTING_NOTES_LENGTH,
);

export const SightingSchema = Yup.object().shape({
	commonName: CommonName,
	date: SightingDate,
	notes: Notes,
});
