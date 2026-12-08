import type { Href } from "expo-router";

/** Details screen description list item. */
export interface DescriptionListItem {
	label: string;
	details: string;
	href?: Href;
}
