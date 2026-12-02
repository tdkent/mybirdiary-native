import { AppwriteException } from "react-native-appwrite";
import { account } from "@/lib/appwrite";
import { createSession } from "@/services/api/auth";
import { VALID_LOGIN } from "@/test/fixtures";
import { MOCK_USER } from "@/test/mocks";

const mockCreateEmailPasswordSession = jest.mocked(
	account.createEmailPasswordSession,
);
const mockGet = jest.mocked(account.get);

describe("createSession", () => {
	test("calls account.createEmailPasswordSession with the correct inputs", async () => {
		mockCreateEmailPasswordSession.mockResolvedValueOnce({} as never);
		mockGet.mockResolvedValueOnce(MOCK_USER);

		await createSession(VALID_LOGIN);

		expect(mockCreateEmailPasswordSession).toHaveBeenCalledTimes(1);
		expect(mockGet).toHaveBeenCalledTimes(1);

		expect(mockCreateEmailPasswordSession).toHaveBeenCalledWith({
			email: VALID_LOGIN.email,
			password: VALID_LOGIN.password,
		});
	});

	test("calls account.get and fetches the user after creating a session", async () => {
		mockCreateEmailPasswordSession.mockResolvedValueOnce({} as never);
		mockGet.mockResolvedValueOnce(MOCK_USER);

		const result = await createSession(VALID_LOGIN);

		const [createSessionOrder] =
			mockCreateEmailPasswordSession.mock.invocationCallOrder;
		const [getOrder] = mockGet.mock.invocationCallOrder;

		// test invocation order
		expect(createSessionOrder).toBeLessThan(getOrder);

		expect(result).toEqual(MOCK_USER);
	});

	test("does not fetch user if session fails", async () => {
		const error = new AppwriteException("Invalid credentials");
		mockCreateEmailPasswordSession.mockRejectedValueOnce(error);

		await expect(createSession(VALID_LOGIN)).rejects.toBe(error);

		expect(mockCreateEmailPasswordSession).toHaveBeenCalledTimes(1);
		expect(mockGet).not.toHaveBeenCalled();
	});
});
