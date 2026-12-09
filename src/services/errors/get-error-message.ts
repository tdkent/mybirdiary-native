import { AppwriteException } from "react-native-appwrite";
import {
	APPWRITE_ERROR_MESSAGES,
	type AppwriteErrorMessage,
	MESSAGES,
} from "@/constants/messages";

/** Type predicate that narrows type of Appwrite error `type` value. */
function isKnownAppwriteErrorType(type: string): type is AppwriteErrorMessage {
	return Object.hasOwn(APPWRITE_ERROR_MESSAGES, type);
}

/** Create error message from error object input. */
export function getErrorMessage(e: unknown) {
	if (e instanceof Error) {
		if (e.message.startsWith("fetch failed"))
			return MESSAGES.common.errors.fetchFailed;
	}

	if (e instanceof AppwriteException) {
		if (isKnownAppwriteErrorType(e.type)) {
			return APPWRITE_ERROR_MESSAGES[e.type];
		}

		console.error(e);
		return MESSAGES.common.errors.appwriteUnexpected;
	}

	console.error(e);
	return MESSAGES.common.errors.unknown;
}
