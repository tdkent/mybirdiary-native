import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useRestoreTheme } from "@/hooks/use-restore-theme";

/** Controls how the Splash screen renders. */
export default function SplashScreenController() {
	const { isAuthChecked } = useAuth();
	const isThemeChecked = useRestoreTheme();

	useEffect(() => {
		if (isAuthChecked && isThemeChecked) {
			SplashScreen.hide();
		}
	}, [isAuthChecked, isThemeChecked]);

	return null;
}
