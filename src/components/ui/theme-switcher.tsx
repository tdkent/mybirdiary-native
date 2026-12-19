import { Host, Picker, Row, Spacer, Text } from "@expo/ui";
import { useEffect, useState } from "react";
import { Uniwind, useUniwind } from "uniwind";
import { MESSAGES } from "@/constants/messages";

const themes: { name: "light" | "dark" | "system"; label: string }[] = [
	{ name: "light", label: MESSAGES.account.actions.light },
	{ name: "dark", label: MESSAGES.account.actions.dark },
	{ name: "system", label: MESSAGES.account.actions.system },
];

/** Switch color theme with Host-wrapped universal native Picker. */
export default function ThemeSwitcher() {
	const { theme, hasAdaptiveThemes } = useUniwind();
	const activeTheme = hasAdaptiveThemes ? "system" : theme;

	const [value, setValue] = useState<"light" | "dark" | "system">(activeTheme);

	useEffect(() => {
		Uniwind.setTheme(value);
	}, [value]);

	return (
		<Host
			matchContents={{ vertical: true }}
			// Omit color scheme to follow the device setting
			colorScheme={value === "system" ? undefined : value}
		>
			<Row alignment="center" style={{ padding: 16 }}>
				<Text>{MESSAGES.account.fields.colorTheme}</Text>
				<Spacer flexible />
				<Picker selectedValue={value} onValueChange={setValue}>
					{themes.map(({ name, label }) => (
						<Picker.Item key={name} label={label} value={name} />
					))}
				</Picker>
			</Row>
		</Host>
	);
}
