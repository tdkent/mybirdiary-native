import type { Models } from "react-native-appwrite";
import { MESSAGES } from "@/constants/messages";
import type { Bird, BirdFamily, BirdOrder, Sighting } from "@/types/db";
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

/* ── Appwrite ──────────────────────────────────────────── */

export const DEFAULT_APPWRITE_ROW: Models.Row = Object.freeze({
	$id: "",
	$sequence: "",
	$tableId: "",
	$databaseId: "",
	$createdAt: "",
	$updatedAt: "",
	$permissions: [],
});

/* ── Birds ──────────────────────────────────────────── */

export const BIRD_ORDER_ACCIPITRIFORMES: BirdOrder = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "bird-order-1234",
	commonName: "Hawks, Kites, Eagles, and Allies",
	scientificName: "Accipitriformes",
	description:
		"Most of the birds of prey active by day, including hawks, eagles, kites, ospreys, and Old World vultures.",
	birdFamilies: [],
});

export const BIRD_ORDER_PELECANIFORMES: BirdOrder = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "bird-order-2345",
	commonName: "Pelicans, Herons, Ibises, and Allies",
	scientificName: "Pelecaniformes",
	description:
		"Medium-sized and large waterbirds found worldwide, including the pelicans, herons, and ibises. Cormorants, boobies, frigatebirds, and tropicbirds were once included but now have orders of their own.",
	birdFamilies: [],
});

export const BIRD_FAMILY_ARDEIDAE: BirdFamily = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "bird-family-1234",
	commonName: "Herons, Egrets, and Bitterns",
	scientificName: "Ardeidae",
	description:
		"Long-legged, long-necked birds of fresh water and coasts with long bills. The family includes the herons, the egrets, which are mostly white or have showy breeding plumes, and the bitterns.",
	birds: [],
	birdOrder: BIRD_ORDER_PELECANIFORMES,
});

export const BIRD_FAMILY_ACCIPITRIDAE: BirdFamily = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "bird-family-2345",
	commonName: "Hawks, Eagles, and Kites",
	scientificName: "Accipitridae",
	description:
		"Small to large birds of prey with strongly hooked bills, including hawks, eagles, kites, and Old World vultures.",
	birds: [],
	birdOrder: BIRD_ORDER_ACCIPITRIFORMES,
});

export const BIRD_GREEN_HERON: Bird = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "bird-1234",
	commonName: "Green Heron",
	searchName: "green heron",
	scientificName: "Butorides virescens",
	description:
		"A small heron with a glossy greenish-black cap and iridescent greenish back. It lives around wetlands, ponds, lakes, and canals in North and Central America.",
	birdFamily: BIRD_FAMILY_ARDEIDAE,
	birdImages: [],
});

export const BIRD_GREAT_BLUE_HERON: Bird = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "bird-2345",
	commonName: "Great Blue Heron",
	searchName: "great blue heron",
	scientificName: "Ardea herodias",
	description:
		"A large wading bird common near shores and wetlands over most of North and Central America. An all-white population lives in South Florida and the Caribbean.",
	birdFamily: BIRD_FAMILY_ARDEIDAE,
	birdImages: [],
});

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
	$id: "sighting-1234",
	date: "2026-11-01T00:00:00.000+00:00",
	notes: "Fishing near a stream",
	bird: BIRD_GREEN_HERON,
});

export const SIGHTING_GREAT_BLUE_HERON: Sighting = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "sighting-2345",
	date: "2026-11-02T00:00:00.000+00:00",
	notes: "Wading in water looking for fish",
	bird: BIRD_GREAT_BLUE_HERON,
});
