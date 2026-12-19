import { AppwriteException } from "react-native-appwrite";
import { MESSAGES } from "@/constants/messages";
import { getErrorMessage } from "@/services/errors/get-error-message";

describe("getErrorMessage", () => {
	test("fetch failed error returns correct message", () => {
		const msg = getErrorMessage(Error("fetch failed"));
		expect(msg).toBe(MESSAGES.common.errors.fetchFailed);
	});

	const appwriteErrors = [
		{
			type: "general_argument_invalid",
			msg: MESSAGES.auth.errors.invalidCredentials,
		},
		{
			type: "general_unauthorized_scope",
			msg: MESSAGES.auth.errors.unauthorized,
		},
		{
			type: "user_already_exists",
			msg: MESSAGES.auth.errors.alreadyRegistered,
		},
		{
			type: "user_invalid_credentials",
			msg: MESSAGES.auth.errors.incorrectCredentials,
		},
		{ type: "some_other_type", msg: MESSAGES.common.errors.appwriteUnexpected },
	];

	test.each(appwriteErrors)(
		"match appwrite type to error message: %s",
		({ type, msg }) => {
			jest.spyOn(console, "error").mockImplementation(() => {});

			const errorMsg = getErrorMessage(new AppwriteException("xxx", 400, type));
			expect(errorMsg).toBe(msg);
		},
	);

	test("unknown error returns correct message", () => {
		jest.spyOn(console, "error").mockImplementation(() => {});

		const msg = getErrorMessage(Error("unknown error"));
		expect(msg).toBe(MESSAGES.common.errors.unknown);
	});
});
