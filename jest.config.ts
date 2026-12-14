import type { Config } from "jest";

const config: Config = {
	preset: "jest-expo",
	setupFiles: ["<rootDir>/src/test/env.ts"],
	setupFilesAfterEnv: ["<rootDir>/src/test/setup.ts"],
	// This replaces jest-expo's list rather than extending it, so it repeats
	// the preset's patterns (node_modules/jest-expo/jest-preset.js) and adds
	// packages that ship untranspiled ESM.
	transformIgnorePatterns: [
		"/node_modules/(?!(.pnpm|react-native|@react-native|@react-native-community|expo|@expo|@expo-google-fonts|react-navigation|@react-navigation|@sentry/react-native|native-base|standard-navigation|@shopify/flash-list))",
		"/node_modules/react-native-reanimated/plugin/",
		"/node_modules/@react-native/babel-preset/",
	],
};

export default config;
