import * as z from "zod";
import type { RowFor } from "@/types/db";

export function validateRouteParams({
	id,
	table,
}: {
	id: string | string[] | undefined;
	table: keyof RowFor;
}) {
	if (typeof id !== "string") return null;

	let result: z.ZodSafeParseResult<string>;

	if (table === "sightings") {
		// ID.unique() strings are default 20 lowercase hex characters
		// String length can be changed by entering a padding value
		// ex: ID.unique(10) adds 10 padded chars (default is 7)
		result = z
			.string()
			.regex(/^[a-f0-9]{20}$/)
			.safeParse(id);
	} else {
		// all tables with pre-seeded data use uuid strings
		result = z.uuidv4().safeParse(id);
	}

	if (!result.success) return null;

	return id;
}
