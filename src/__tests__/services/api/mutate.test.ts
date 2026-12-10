import { AppwriteException, Permission, Role } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import { MESSAGES } from "@/constants/messages";
import { tablesDB } from "@/lib/appwrite";
import { birdId, createSighting } from "@/services/api/mutate";
import {
	BIRD_GREEN_HERON,
	SIGHTING_GREEN_HERON,
	USER_ID,
} from "@/test/fixtures";
import type { SightingFormInputs } from "@/types/forms";

const mockCreateRow = jest.mocked(tablesDB.createRow);

const CREATE_SIGHTING_INPUTS: SightingFormInputs = {
	commonName: BIRD_GREEN_HERON.commonName,
	date: new Date("2026-11-27T12:00:00.000Z"),
	notes: SIGHTING_GREEN_HERON.notes as string,
};

describe("createSighting", () => {
	test("calls createRow with correct inputs and permissions", async () => {
		mockCreateRow.mockResolvedValueOnce({} as never);

		const result = await createSighting({
			userId: USER_ID,
			formValues: CREATE_SIGHTING_INPUTS,
		});

		expect(mockCreateRow).toHaveBeenCalledTimes(1);
		expect(mockCreateRow).toHaveBeenCalledWith({
			databaseId: CONFIG.DATABASE_ID,
			tableId: CONFIG.SIGHTINGS_TABLE_ID,
			rowId: "unique-id",
			data: {
				bird: birdId,
				date: CREATE_SIGHTING_INPUTS.date,
				notes: SIGHTING_GREEN_HERON.notes,
			},
			permissions: [
				Permission.read(Role.user(USER_ID)),
				Permission.update(Role.user(USER_ID)),
				Permission.delete(Role.user(USER_ID)),
			],
		});
		expect(result).toBeUndefined();
	});

	test("fetch failed error throws with correct message", async () => {
		mockCreateRow.mockRejectedValueOnce(new Error("fetch failed"));

		await expect(
			createSighting({
				userId: USER_ID,
				formValues: CREATE_SIGHTING_INPUTS,
			}),
		).rejects.toThrow(MESSAGES.common.errors.fetchFailed);
	});

	test.each([
		{
			type: "general_unauthorized_scope",
			code: 401,
			msg: MESSAGES.auth.errors.unauthorized,
		},
		{
			type: "some_other_type",
			code: 400,
			msg: MESSAGES.common.errors.appwriteUnexpected,
		},
	])("$type error throws with correct message", async ({ type, code, msg }) => {
		mockCreateRow.mockRejectedValueOnce(
			new AppwriteException("xxx", code, type),
		);

		await expect(
			createSighting({
				userId: USER_ID,
				formValues: CREATE_SIGHTING_INPUTS,
			}),
		).rejects.toThrow(msg);
	});
});
