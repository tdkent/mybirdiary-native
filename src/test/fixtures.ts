import type { Models } from "react-native-appwrite";
import type { SortableTableColumn } from "@/constants/db";
import { MESSAGES } from "@/constants/messages";
import type {
	Bird,
	BirdFamily,
	BirdImage,
	BirdOrder,
	Sighting,
} from "@/types/db";
import type { DescriptionListItem } from "@/types/ui";

/* ── Auth ──────────────────────────────────────────── */

export const USER_ID = "user-123";
export const USER_EMAIL = "test@fake.me";

export const VALID_LOGIN = Object.freeze({
	email: USER_EMAIL,
	password: "password123",
});

export const INVALID_LOGIN = Object.freeze({
	email: "invalid-email",
	password: "abcd",
});

export const VALID_REGISTER = Object.freeze({
	...VALID_LOGIN,
	userId: USER_ID,
});

/* ── Database ──────────────────────────────────────────── */

export const DEFAULT_APPWRITE_ROW: Models.Row = Object.freeze({
	$id: "6b1b8ba2002b4d8963ce",
	$sequence: "",
	$tableId: "",
	$databaseId: "",
	$createdAt: "",
	$updatedAt: "",
	$permissions: [],
});

export const BIRD_SORT_COLUMN: SortableTableColumn = {
	id: 123,
	label: MESSAGES.common.sort.commonNameAsc,
	col: "searchName",
	order: "asc",
};

export const BIRD_FAMILY_OR_ORDER_SORT_COLUMN: SortableTableColumn = {
	id: 234,
	label: MESSAGES.common.sort.commonNameAsc,
	col: "commonName",
	order: "asc",
};

export const SIGHTING_SORT_COLUMN: SortableTableColumn = {
	id: 345,
	label: MESSAGES.common.sort.sightingDateDesc,
	col: "date",
	order: "desc",
};

/* ── Birds ──────────────────────────────────────────── */

export const BIRD_ORDER_ACCIPITRIFORMES: BirdOrder = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "a456dfe5-9808-4dc6-827e-19f834dd1f0e",
	commonName: "Hawks, Kites, Eagles, and Allies",
	scientificName: "Accipitriformes",
	description:
		"Most of the birds of prey active by day, including hawks, eagles, kites, ospreys, and Old World vultures.",
	birdFamilies: [],
});

export const BIRD_ORDER_PELECANIFORMES: BirdOrder = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "7f9c80b2-4992-46b3-9a63-4464cfcffd21",
	commonName: "Pelicans, Herons, Ibises, and Allies",
	scientificName: "Pelecaniformes",
	description:
		"Medium-sized and large waterbirds found worldwide, including the pelicans, herons, and ibises. Cormorants, boobies, frigatebirds, and tropicbirds were once included but now have orders of their own.",
	birdFamilies: [],
});

export const BIRD_FAMILY_ARDEIDAE: BirdFamily = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "0727e282-0a51-459b-b253-3eee78145833",
	commonName: "Herons, Egrets, and Bitterns",
	scientificName: "Ardeidae",
	description:
		"Long-legged, long-necked birds of fresh water and coasts with long bills. The family includes the herons, the egrets, which are mostly white or have showy breeding plumes, and the bitterns.",
	birds: [],
	birdOrder: BIRD_ORDER_PELECANIFORMES,
});

export const BIRD_FAMILY_ACCIPITRIDAE: BirdFamily = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "99fdcbce-3d18-46f2-b072-b6bb1bc4233a",
	commonName: "Hawks, Eagles, and Kites",
	scientificName: "Accipitridae",
	description:
		"Small to large birds of prey with strongly hooked bills, including hawks, eagles, kites, and Old World vultures.",
	birds: [],
	birdOrder: BIRD_ORDER_ACCIPITRIFORMES,
});

const BIRD_GREEN_HERON_BASE: Bird = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "d3da2a00-01ca-4167-aef7-3c3115e81cd4",
	commonName: "Green Heron",
	searchName: "green heron",
	scientificName: "Butorides virescens",
	description:
		"A small heron with a glossy greenish-black cap and iridescent greenish back. It lives around wetlands, ponds, lakes, and canals in North and Central America.",
	birdFamily: BIRD_FAMILY_ARDEIDAE,
	birdImages: [],
});

export const BIRD_GREEN_HERON_IMG: BirdImage = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "b44bb8d8-ca2d-5423-818d-97b8bc8a302b",
	author: "Peter Gabriel",
	authorOriginal: "Peter Gabriel",
	license: "cc-by-sa-4.0",
	variant: "Adult",
	imageKey: "",
	isPrimary: true,
	bird: BIRD_GREEN_HERON_BASE,
});

export const BIRD_GREEN_HERON: Bird = Object.freeze({
	...BIRD_GREEN_HERON_BASE,
	birdImages: [BIRD_GREEN_HERON_IMG],
});

export const BIRD_GREAT_BLUE_HERON_BASE: Bird = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "38af0b2c-441e-4c4c-9a5c-a810edd0e7f7",
	commonName: "Great Blue Heron",
	searchName: "great blue heron",
	scientificName: "Ardea herodias",
	description:
		"A large wading bird common near shores and wetlands over most of North and Central America. An all-white population lives in South Florida and the Caribbean.",
	birdFamily: BIRD_FAMILY_ARDEIDAE,
	birdImages: [],
});

export const BIRD_GREAT_BLUE_HERON_IMG: BirdImage = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "5e0c1f2a-7b3d-5c4e-9f1a-2b3c4d5e6f70",
	author: "Jane Doe",
	authorOriginal: "Jane Doe",
	license: "cc-by-2.0",
	variant: "Adult",
	imageKey: "",
	isPrimary: true,
	bird: BIRD_GREAT_BLUE_HERON_BASE,
});

export const BIRD_GREAT_BLUE_HERON: Bird = Object.freeze({
	...BIRD_GREAT_BLUE_HERON_BASE,
	birdImages: [BIRD_GREAT_BLUE_HERON_IMG],
});

export const BLUE_JAY_INVALID = "Blu Jay";
export const BLUE_JAY_VALID = "Blue Jay";
export const NO_RESULTS_INPUT = "zzz";

export const BIRD_DESCRIPTION_LIST: DescriptionListItem[] = [
	{
		label: MESSAGES.common.fields.commonName,
		details: BIRD_GREEN_HERON.commonName,
	},
	{
		label: MESSAGES.common.fields.scientificName,
		details: BIRD_GREEN_HERON.scientificName,
	},
	{
		label: MESSAGES.common.fields.description,
		details: BIRD_GREEN_HERON.description,
	},
	{
		label: MESSAGES.common.fields.family,
		details: BIRD_GREEN_HERON.birdFamily.commonName,
		href: {
			pathname: "/birds/families/[id]",
			params: { id: BIRD_GREEN_HERON.birdFamily.$id },
		},
	},
	{
		label: MESSAGES.common.fields.order,
		details: BIRD_GREEN_HERON.birdFamily.birdOrder.commonName,
		href: {
			pathname: "/birds/orders/[id]",
			params: { id: BIRD_GREEN_HERON.birdFamily.birdOrder.$id },
		},
	},
];

export const BIRD_FAMILY_DESCRIPTION_LIST: DescriptionListItem[] = [
	{
		label: MESSAGES.common.fields.commonName,
		details: BIRD_FAMILY_ARDEIDAE.commonName,
	},
	{
		label: MESSAGES.common.fields.scientificName,
		details: BIRD_FAMILY_ARDEIDAE.scientificName,
	},
	{
		label: MESSAGES.common.fields.description,
		details: BIRD_FAMILY_ARDEIDAE.description,
	},
	{
		label: MESSAGES.common.fields.order,
		details: BIRD_FAMILY_ARDEIDAE.birdOrder.commonName,
		href: {
			pathname: "/birds/orders/[id]",
			params: { id: BIRD_FAMILY_ARDEIDAE.birdOrder.$id },
		},
	},
];

export const BIRD_ORDER_DESCRIPTION_LIST: DescriptionListItem[] = [
	{
		label: MESSAGES.common.fields.commonName,
		details: BIRD_ORDER_PELECANIFORMES.commonName,
	},
	{
		label: MESSAGES.common.fields.scientificName,
		details: BIRD_ORDER_PELECANIFORMES.scientificName,
	},
	{
		label: MESSAGES.common.fields.description,
		details: BIRD_ORDER_PELECANIFORMES.description,
	},
];

/* ── Sightings ──────────────────────────────────────────── */
export const SIGHTING_GREEN_HERON: Sighting = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "6b1ba839002251a74647",
	date: "2026-11-01T00:00:00.000+00:00",
	notes: "Fishing near a stream",
	bird: BIRD_GREEN_HERON,
});

export const SIGHTING_GREAT_BLUE_HERON: Sighting = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "6b1ba83a00225a14b63c",
	date: "2026-11-02T00:00:00.000+00:00",
	notes: "Wading in water looking for fish",
	bird: BIRD_GREAT_BLUE_HERON,
});
