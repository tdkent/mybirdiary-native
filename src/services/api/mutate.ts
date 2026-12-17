import { ID, Permission, Role } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import { TABLES } from "@/constants/tables";
import { tablesDB } from "@/lib/appwrite";
import { getErrorMessage } from "@/services/errors/get-error-message";
import type { SightingMutation } from "@/types/forms";

/** Add a new sighting in Appwrite db. */
export async function createSighting({
	userId,
	formValues,
}: {
	userId: string;
	formValues: SightingMutation;
}) {
	try {
		await tablesDB.createRow({
			databaseId: CONFIG.DATABASE_ID,
			tableId: TABLES.sightings.tableId,
			rowId: ID.unique(),
			data: {
				bird: formValues.bird,
				date: formValues.date,
				notes: formValues.notes.trim() || null,
			},
			permissions: [
				Permission.read(Role.user(userId)),
				Permission.update(Role.user(userId)),
				Permission.delete(Role.user(userId)),
			],
		});
	} catch (e) {
		throw new Error(getErrorMessage(e));
	}
}
