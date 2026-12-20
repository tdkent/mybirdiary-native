import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Uniwind } from "uniwind";
import { UI } from "@/constants/ui";

/** Set theme value from async storage and return boolean flag. */
export function useRestoreTheme() {
	const [isThemeChecked, setIsThemeChecked] = useState(false);

	useEffect(() => {
		AsyncStorage.getItem(UI.storageKeys.theme)
			.then((saved) => {
				if (saved === "light" || saved === "dark") {
					Uniwind.setTheme(saved);
				}
			})
			// Keep system theme fallback if there's an error
			.catch(() => {})
			.finally(() => setIsThemeChecked(true));
	}, []);

	return isThemeChecked;
}
