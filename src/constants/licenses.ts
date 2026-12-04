export const LICENSES = {
	"cc-by-sa-4.0": {
		label: "CC BY-SA 4.0",
		href: "https://creativecommons.org/licenses/by-sa/4.0",
	},
	"cc-by-2.0": {
		label: "CC BY 2.0",
		href: "https://creativecommons.org/licenses/by/2.0",
	},
	"cc-by-sa-2.0": {
		label: "CC BY-SA 2.0",
		href: "https://creativecommons.org/licenses/by-sa/2.0",
	},
	"cc-by-sa-3.0": {
		label: "CC BY-SA 3.0",
		href: "https://creativecommons.org/licenses/by-sa/3.0",
	},
	"cc-by-4.0": {
		label: "CC BY 4.0",
		href: "https://creativecommons.org/licenses/by/4.0",
	},
	"cc-by-3.0": {
		label: "CC BY 3.0",
		href: "https://creativecommons.org/licenses/by/3.0",
	},
	"cc-by-sa-2.5": {
		label: "CC BY-SA 2.5",
		href: "https://creativecommons.org/licenses/by-sa/2.5",
	},
	"cc-by-sa-3.0-us": {
		label: "CC BY-SA 3.0 US",
		href: "https://creativecommons.org/licenses/by-sa/3.0/us/deed.en",
	},
	"cc-by-sa-3.0-de": {
		label: "CC BY-SA 3.0 DE",
		href: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
	},
	"cc-by-3.0-us": {
		label: "CC BY 3.0 US",
		href: "https://creativecommons.org/licenses/by/3.0/us/deed.en",
	},
	"gfdl-1.2": {
		label: "GFDL 1.2",
		href: "http://www.gnu.org/licenses/old-licenses/fdl-1.2.html",
	},
	cc0: {
		label: "CC0",
		href: "https://creativecommons.org/publicdomain/zero/1.0",
	},
	"public-domain": {
		label: "Public Domain",
		href: null,
	},
} as const;

export type ImageLicense = keyof typeof LICENSES;
