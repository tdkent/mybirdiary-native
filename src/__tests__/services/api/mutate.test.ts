import { AppwriteException, Permission, Role } from "react-native-appwrite";
import { CONFIG } from "@/constants/config";
import { ERROR_MESSAGES } from "@/constants/messages";
import { tablesDB } from "@/lib/appwrite";
import { birdId, createSighting } from "@/services/api/mutate";
import { BIRD_GREEN_HERON, SIGHTING_BASE, USER_ID } from "@/test/fixtures";
import type { SightingFormInputs } from "@/types/forms";

const mockCreateRow = jest.mocked(tablesDB.createRow);

const NOW = new Date(2026, 10, 27, 12, 0);

const CREATE_SIGHTING_INPUTS: SightingFormInputs = {
	commonName: BIRD_GREEN_HERON.commonName,
	date: NOW,
	description: SIGHTING_BASE.description,
};

describe("createSighting", () => {
	beforeEach(() => {
		jest.useFakeTimers({ now: NOW });
	});

	afterEach(() => {
		jest.useRealTimers();
	});

	test("calls createRow with correct inputs and permissions", async () => {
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
				description: CREATE_SIGHTING_INPUTS.description,
			},
			permissions: [
				Permission.read(Role.user(USER_ID)),
				Permission.update(Role.user(USER_ID)),
				Permission.delete(Role.user(USER_ID)),
			],
		});
		expect(result).toEqual(undefined);
	});

	test("fetch failed error throws with correct message", async () => {
		mockCreateRow.mockRejectedValueOnce(new Error("fetch failed"));

		await expect(
			createSighting({
				userId: USER_ID,
				formValues: CREATE_SIGHTING_INPUTS,
			}),
		).rejects.toThrow(ERROR_MESSAGES.FETCH_FAILED);
	});

	test.each([
		{
			type: "general_unauthorized_scope",
			code: 401,
			msg: ERROR_MESSAGES.UNAUTHORIZED,
		},
		{
			type: "some_other_type",
			code: 400,
			msg: ERROR_MESSAGES.APPWRITE_UNEXPECTED,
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
