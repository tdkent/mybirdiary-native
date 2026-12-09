import type { Href } from "expo-router";
import { CONFIG } from "@/constants/config";
import { MESSAGES } from "@/constants/messages";
import type { RowFor, Sighting, TableName } from "@/types/db";
import type { DescriptionListItem } from "@/types/ui";

interface TableConfig<K extends TableName> {
	tableId: string;
	userScoped: boolean;
	/** Queries used to fetch list data. */
	listSelect: string[];
	/** Queries used to fetch details data. */
	detailsSelect: string[];
	viewAllHref: Href;
	listItem: (row: RowFor[K]) => {
		href: Href;
		label: string;
	};
	details: (row: RowFor[K]) => {
		headingText: string;
		descriptionList: DescriptionListItem[];
	};
}

export const TABLES: { [K in TableName]: TableConfig<K> } = {
	birds: {
		tableId: CONFIG.BIRDS_TABLE_ID,
		userScoped: false,
		listSelect: ["*"],
		detailsSelect: ["*", "birdFamily.*", "birdFamily.birdOrder.*"],
		viewAllHref: "/birds",
		listItem: (row) => ({
			href: { pathname: "/birds/[id]", params: { id: row.$id } },
			label: row.commonName,
		}),
		details: ({ commonName, scientificName, description, birdFamily }) => ({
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
		}),
	},
	birdFamilies: {
		tableId: CONFIG.BIRD_FAMILIES_TABLE_ID,
		userScoped: false,
		listSelect: ["*"],
		detailsSelect: ["*", "birdOrder.*"],
		viewAllHref: "/birds/families",
		listItem: (row) => ({
			href: {
				pathname: "/birds/families/[id]",
				params: { id: row.$id },
			},
			label: row.commonName,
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
		}),
	},
	birdOrders: {
		tableId: CONFIG.BIRD_ORDERS_TABLE_ID,
		userScoped: false,
		listSelect: ["*"],
		detailsSelect: ["*"],
		viewAllHref: "/birds/orders",
		listItem: (row) => ({
			href: {
				pathname: "/birds/orders/[id]",
				params: { id: row.$id },
			},
			label: row.commonName,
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
		}),
	},
	sightings: {
		tableId: CONFIG.SIGHTINGS_TABLE_ID,
		userScoped: true,
		listSelect: ["*", "bird.*"],
		detailsSelect: ["*", "bird.*"],
		viewAllHref: "/sightings",
		listItem: (row) => ({
			href: {
				pathname: "/sightings/[id]",
				params: { id: row.$id },
			},
			label: birdNameOrUnknown(row),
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
		}),
	},
};

/** Get common name or alt text. */
function birdNameOrUnknown(row: Sighting) {
	if (!row.bird) return MESSAGES.sightings.empty.bird;
	return row.bird.commonName;
}
