import type { Href } from "expo-router";
import { CONFIG } from "@/constants/config";
import { DISPLAY_MESSAGES } from "@/constants/messages";
import type { RowFor, Sighting, TableName } from "@/types/db";
import type { DescriptionListItem } from "@/types/ui";

interface TableConfig<K extends TableName> {
	tableId: string;
	userScoped: boolean;
	/** Queries used to fetch list data. */
	listSelect: string[];
	/** Queries used to fetch details data. */
	detailsSelect: string[];
	label: string;
	listHref: Href;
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
		label: "birds",
		listHref: "/birds",
		listItem: (row) => ({
			href: { pathname: "/birds/[id]", params: { id: row.$id } },
			label: row.commonName,
		}),
		details: ({ commonName, scientificName, description, birdFamily }) => ({
			headingText: `Bird Details: ${commonName}`,
			descriptionList: [
				{
					label: "Common Name",
					details: commonName,
				},
				{
					label: "Scientific Name",
					details: scientificName,
				},
				{
					label: "Description",
					details: description,
				},
				{
					label: "Family",
					details: birdFamily.commonName,
					href: {
						pathname: "/birds/families/[id]",
						params: { id: birdFamily.$id },
					},
				},
				{
					label: "Order",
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
		label: "families",
		listHref: "/birds/families",
		listItem: (row) => ({
			href: {
				pathname: "/birds/families/[id]",
				params: { id: row.$id },
			},
			label: row.commonName,
		}),
		details: ({ commonName, scientificName, description, birdOrder }) => ({
			headingText: `Bird Family Details: ${commonName}`,
			descriptionList: [
				{
					label: "Common Name",
					details: commonName,
				},
				{
					label: "Scientific Name",
					details: scientificName,
				},
				{
					label: "Description",
					details: description,
				},
				{
					label: "Order",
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
		label: "orders",
		listHref: "/birds/orders",
		listItem: (row) => ({
			href: {
				pathname: "/birds/orders/[id]",
				params: { id: row.$id },
			},
			label: row.commonName,
		}),
		details: ({ commonName, scientificName, description }) => ({
			headingText: `Bird Order Details: ${commonName}`,
			descriptionList: [
				{
					label: "Common Name",
					details: commonName,
				},
				{
					label: "Scientific Name",
					details: scientificName,
				},
				{
					label: "Description",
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
		label: "sightings",
		listHref: "/sightings",
		listItem: (row) => ({
			href: {
				pathname: "/sightings/[id]",
				params: { id: row.$id },
			},
			label: birdName(row),
		}),
		details: (row) => ({
			headingText: `Sighting Details: ${birdName(row)}`,
			descriptionList: [
				{
					label: "Species",
					details: birdName(row),
				},
				{
					label: "Notes",
					details: row.notes || DISPLAY_MESSAGES.NO_NOTE,
				},
			],
		}),
	},
};

/** Get common name or alt text. */
function birdName(row: Sighting) {
	if (!row.bird) return DISPLAY_MESSAGES.UNKNOWN_BIRD;
	return row.bird.commonName;
}
