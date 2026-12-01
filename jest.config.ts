import type { Config } from "jest";

const config: Config = {
	preset: "jest-expo",
	setupFiles: ["<rootDir>/src/test/env.ts"],
	setupFilesAfterEnv: ["<rootDir>/src/test/setup.ts"],
};

export default config;
