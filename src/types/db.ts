import type { Models } from "react-native-appwrite";
import type { ImageLicense } from "@/constants/licenses";

/** Bird db model. */
export type Bird = Models.Row & {
	commonName: string;
	searchName: string;
	scientificName: string;
	description: string;
	birdFamily: BirdFamily;
	birdImages: BirdImage[];
};

/** Order db model. */
export type BirdOrder = Models.Row & {
	commonName: string;
	scientificName: string;
	description: string;
	birdFamilies: BirdFamily[];
};

/** Family db model. */
export type BirdFamily = Models.Row & {
	commonName: string;
	scientificName: string;
	description: string;
	birdOrder: BirdOrder;
	birds: Bird[];
};

/** Bird Image db model. */
export type BirdImage = Models.Row & {
	author: string | null;
	license: ImageLicense | null;
	variant: "Adult" | "Juvenile";
	imageKey: string;
	bird: Bird;
};

/** Sighting db model */
export type Sighting = Models.Row & {
	bird: Bird | null;
	date: string;
	notes: string | null;
};

/** Map tables to data types. */
export interface RowFor {
	birds: Bird;
	birdFamilies: BirdFamily;
	birdOrders: BirdOrder;
	sightings: Sighting;
}

/** Names of queryable tables in db. */
export type TableName = keyof RowFor;
