import type { Href } from "expo-router";
import { CONFIG } from "@/constants/config";
import {
	SORTABLE_TABLE_COLUMNS,
	type SortableTableColumn,
} from "@/constants/db";
import { MESSAGES } from "@/constants/messages";
import type { BirdImage, RowFor, Sighting, TableName } from "@/types/db";
import type { DescriptionListItem } from "@/types/ui";

interface TableConfig<K extends TableName> {
	tableId: string;
	userScoped: boolean;
	/** Queries used to fetch list data. */
	listSelect: string[];
	/** Queries used to fetch details data. */
	detailsSelect: string[];
	/** Queries used to sort list data. */
	sortColumns: SortableTableColumn[];
	viewAllHref: Href;
	listItem: (row: RowFor[K]) => {
		href: Href;
		label: string;
		image: BirdImage | null;
	};
	details: (row: RowFor[K]) => {
		headingText: string;
		descriptionList: DescriptionListItem[];
		images: {
			all: BirdImage[];
			primary: BirdImage;
			accessibilityLabel: string;
		} | null;
	};
}

export const TABLES: { [K in TableName]: TableConfig<K> } = {
	birds: {
		tableId: CONFIG.BIRDS_TABLE_ID,
		userScoped: false,
		listSelect: ["*", "birdImages.*"],
		detailsSelect: [
			"*",
			"birdFamily.*",
			"birdFamily.birdOrder.*",
			"birdImages.*",
		],
		sortColumns: [
			SORTABLE_TABLE_COLUMNS.searchName.asc,
			SORTABLE_TABLE_COLUMNS.searchName.desc,
			SORTABLE_TABLE_COLUMNS.scientificName.asc,
			SORTABLE_TABLE_COLUMNS.scientificName.desc,
		],
		viewAllHref: "/birds",
		listItem: (row) => ({
			href: { pathname: "/birds/[id]", params: { id: row.$id } },
			label: row.commonName,
			image: primaryImageOrDefault(row.birdImages),
		}),
		details: ({
			commonName,
			scientificName,
			description,
			birdFamily,
			birdImages,
		}) => ({
			headingText: MESSAGES.common.detailsHeading(
				MESSAGES.birds.titles.details,
				commonName,
			),
			descriptionList: [
				{
					label: MESSAGES.common.fields.commonName,
					details: commonName,
				},
				{
					label: MESSAGES.common.fields.scientificName,
					details: scientificName,
				},
				{
					label: MESSAGES.common.fields.description,
					details: description,
				},
				{
					label: MESSAGES.common.fields.family,
					details: birdFamily.commonName,
					href: {
						pathname: "/birds/families/[id]",
						params: { id: birdFamily.$id },
					},
				},
				{
					label: MESSAGES.common.fields.order,
					details: birdFamily.birdOrder.commonName,
					href: {
						pathname: "/birds/orders/[id]",
						params: { id: birdFamily.birdOrder.$id },
					},
				},
			],
			images: {
				all: birdImages,
				primary: primaryImageOrDefault(birdImages),
				accessibilityLabel: commonName,
			},
		}),
	},
	birdFamilies: {
		tableId: CONFIG.BIRD_FAMILIES_TABLE_ID,
		userScoped: false,
		listSelect: ["*"],
		detailsSelect: ["*", "birdOrder.*"],
		sortColumns: [
			SORTABLE_TABLE_COLUMNS.commonName.asc,
			SORTABLE_TABLE_COLUMNS.commonName.desc,
			SORTABLE_TABLE_COLUMNS.scientificName.asc,
			SORTABLE_TABLE_COLUMNS.scientificName.desc,
		],
		viewAllHref: "/birds/families",
		listItem: (row) => ({
			href: {
				pathname: "/birds/families/[id]",
				params: { id: row.$id },
			},
			label: row.commonName,
			image: null,
		}),
		details: ({ commonName, scientificName, description, birdOrder }) => ({
			headingText: MESSAGES.common.detailsHeading(
				MESSAGES.birdFamilies.titles.details,
				commonName,
			),
			descriptionList: [
				{
					label: MESSAGES.common.fields.commonName,
					details: commonName,
				},
				{
					label: MESSAGES.common.fields.scientificName,
					details: scientificName,
				},
				{
					label: MESSAGES.common.fields.description,
					details: description,
				},
				{
					label: MESSAGES.common.fields.order,
					details: birdOrder.commonName,
					href: {
						pathname: "/birds/orders/[id]",
						params: { id: birdOrder.$id },
					},
				},
			],
			images: null,
		}),
	},
	birdOrders: {
		tableId: CONFIG.BIRD_ORDERS_TABLE_ID,
		userScoped: false,
		listSelect: ["*"],
		detailsSelect: ["*"],
		sortColumns: [
			SORTABLE_TABLE_COLUMNS.commonName.asc,
			SORTABLE_TABLE_COLUMNS.commonName.desc,
			SORTABLE_TABLE_COLUMNS.scientificName.asc,
			SORTABLE_TABLE_COLUMNS.scientificName.desc,
		],
		viewAllHref: "/birds/orders",
		listItem: (row) => ({
			href: {
				pathname: "/birds/orders/[id]",
				params: { id: row.$id },
			},
			label: row.commonName,
			image: null,
		}),
		details: ({ commonName, scientificName, description }) => ({
			headingText: MESSAGES.common.detailsHeading(
				MESSAGES.birdOrders.titles.details,
				commonName,
			),
			descriptionList: [
				{
					label: MESSAGES.common.fields.commonName,
					details: commonName,
				},
				{
					label: MESSAGES.common.fields.scientificName,
					details: scientificName,
				},
				{
					label: MESSAGES.common.fields.description,
					details: description,
				},
			],
			images: null,
		}),
	},
	sightings: {
		tableId: CONFIG.SIGHTINGS_TABLE_ID,
		userScoped: true,
		listSelect: ["*", "bird.*"],
		detailsSelect: ["*", "bird.*"],
		sortColumns: [
			SORTABLE_TABLE_COLUMNS.date.desc,
			SORTABLE_TABLE_COLUMNS.date.asc,
		],
		viewAllHref: "/sightings",
		listItem: (row) => ({
			href: {
				pathname: "/sightings/[id]",
				params: { id: row.$id },
			},
			label: birdNameOrUnknown(row),
			image: null,
		}),
		details: (row) => ({
			headingText: MESSAGES.common.detailsHeading(
				MESSAGES.sightings.titles.details,
				birdNameOrUnknown(row),
			),
			descriptionList: [
				{
					label: MESSAGES.common.fields.species,
					details: birdNameOrUnknown(row),
				},
				{
					label: MESSAGES.common.fields.notes,
					details: row.notes || MESSAGES.sightings.empty.notes,
				},
			],
			images: null,
		}),
	},
};

/** Get common name or alt text. */
function birdNameOrUnknown(row: Sighting) {
	if (!row.bird) return MESSAGES.sightings.empty.bird;
	return row.bird.commonName;
}

/** Return primary or default image of bird. */
function primaryImageOrDefault(images: BirdImage[]) {
	const primary = images.find((img) => img.isPrimary);
	if (!primary) return images[0];
	return primary;
}
