import { Column, Host, Picker, Row, Spacer, Text } from "@expo/ui";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { Uniwind, useUniwind } from "uniwind";
import { MESSAGES } from "@/constants/messages";
import { UI } from "@/constants/ui";

type ThemeOption = "light" | "dark" | "system";

const themes: { name: ThemeOption; label: string }[] = [
	{ name: "light", label: MESSAGES.account.fields.lightTheme },
	{ name: "dark", label: MESSAGES.account.fields.darkTheme },
	{ name: "system", label: MESSAGES.account.fields.systemTheme },
];

/** Switch color theme with Host-wrapped universal native Picker. */
export default function ThemeSwitcher() {
	const [error, setError] = useState<string | null>(null);
	const { theme, hasAdaptiveThemes } = useUniwind();

	const activeTheme = (hasAdaptiveThemes ? "system" : theme) as ThemeOption;

	async function handleChange(value: ThemeOption) {
		setError(null);
		Uniwind.setTheme(value);
		try {
			await AsyncStorage.setItem(UI.storageKeys.theme, value);
		} catch (e) {
			console.error(e);
			setError(MESSAGES.account.errors.themeStorage);
		}
	}

	return (
		<Host
			matchContents={{ vertical: true }}
			// Omit color scheme to follow the device setting
			colorScheme={activeTheme === "system" ? undefined : activeTheme}
		>
			<Column style={{ padding: 16 }} spacing={12}>
				<Row alignment="center">
					<Text>{MESSAGES.account.fields.colorTheme}</Text>
					<Spacer flexible />
					<Picker selectedValue={activeTheme} onValueChange={handleChange}>
						{themes.map(({ name, label }) => (
							<Picker.Item key={name} label={label} value={name} />
						))}
					</Picker>
				</Row>
				{error && (
					<Text textStyle={{ fontSize: 16, color: "red" }}>
						{MESSAGES.account.errors.themeStorage}
					</Text>
				)}
			</Column>
		</Host>
	);
}
