import type { Models } from "react-native-appwrite";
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

export const BIRD_ORDER_PELECANIFORMES: BirdOrder = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	commonName: "Pelicans, Herons, Ibises, and Allies",
	scientificName: "Pelecaniformes",
	description:
		"Medium-sized and large waterbirds found worldwide, including the pelicans, herons, and ibises. Cormorants, boobies, frigatebirds, and tropicbirds were once included but now have orders of their own.",
	birdFamilies: [],
});

export const BIRD_FAMILY_ARDEIDAE: BirdFamily = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	commonName: "Herons, Egrets, and Bitterns",
	scientificName: "Ardeidae",
	description:
		"Long-legged, long-necked birds of fresh water and coasts with long bills. The family includes the herons, the egrets, which are mostly white or have showy breeding plumes, and the bitterns.",
	birds: [],
	birdOrder: BIRD_ORDER_PELECANIFORMES,
});

export const BIRD_GREEN_HERON: Bird = Object.freeze({
	...DEFAULT_APPWRITE_ROW,
	$id: "bird-1234",
	commonName: "Green Heron",
	searchName: "green heron",
	scientificName: "Butorides virescens",
	description: "A small heron with green plumage",
	birdFamily: BIRD_FAMILY_ARDEIDAE,
	birdImages: [],
});

export const BIRD_DETAILS: DescriptionListItem[] = [
	{
		label: "Common Name",
		details: BIRD_GREEN_HERON.commonName,
	},
	{
		label: "Scientific Name",
		details: BIRD_GREEN_HERON.scientificName,
	},
	{
		label: "Description",
		details: BIRD_GREEN_HERON.description,
	},
];

/* ── Sightings ──────────────────────────────────────────── */
export const SIGHTING_BASE: Pick<Sighting, "$id" | "date" | "notes" | "bird"> =
	Object.freeze({
		$id: "sighting-1234",
		date: "2026-11-01T00:00:00.000+00:00",
		notes: "Fishing near a stream",
		bird: null,
	});
