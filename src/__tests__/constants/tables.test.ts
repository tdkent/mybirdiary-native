import { DISPLAY_MESSAGES } from "@/constants/messages";
import { TABLES } from "@/constants/tables";
import {
	BIRD_DESCRIPTION_LIST,
	BIRD_FAMILY_ARDEIDAE,
	BIRD_FAMILY_DESCRIPTION_LIST,
	BIRD_GREEN_HERON,
	BIRD_ORDER_DESCRIPTION_LIST,
	BIRD_ORDER_PELECANIFORMES,
	SIGHTING_GREEN_HERON,
} from "@/test/fixtures";
import {
	MOCK_SIGHTING_ROW_WITH_NULL_BIRD,
	MOCK_SIGHTING_ROW_WITH_NULL_NOTES,
} from "@/test/mocks";

describe("Tables constant", () => {
	describe("birds record", () => {
		test("returns bird list item href and label", () => {
			const { href, label } = TABLES.birds.listItem(BIRD_GREEN_HERON);

			expect(label).toEqual(BIRD_GREEN_HERON.commonName);
			expect(href).toStrictEqual({
				pathname: "/birds/[id]",
				params: { id: BIRD_GREEN_HERON.$id },
			});
		});
		test("returns bird details heading text and description list", () => {
			const { headingText, descriptionList } =
				TABLES.birds.details(BIRD_GREEN_HERON);

			expect(headingText).toEqual(
				`Bird Details: ${BIRD_GREEN_HERON.commonName}`,
			);
			expect(descriptionList).toStrictEqual(BIRD_DESCRIPTION_LIST);
		});
	});

	describe("birdFamilies record", () => {
		test("returns family list item href and label", () => {
			const { href, label } =
				TABLES.birdFamilies.listItem(BIRD_FAMILY_ARDEIDAE);

			expect(label).toEqual(BIRD_FAMILY_ARDEIDAE.commonName);
			expect(href).toStrictEqual({
				pathname: "/birds/families/[id]",
				params: { id: BIRD_FAMILY_ARDEIDAE.$id },
			});
		});

		test("returns bird family details heading text and description list", () => {
			const { headingText, descriptionList } =
				TABLES.birdFamilies.details(BIRD_FAMILY_ARDEIDAE);

			expect(headingText).toEqual(
				`Bird Family Details: ${BIRD_FAMILY_ARDEIDAE.commonName}`,
			);
			expect(descriptionList).toStrictEqual(BIRD_FAMILY_DESCRIPTION_LIST);
		});
	});

	describe("birdOrders record", () => {
		test("returns order list item href and label", () => {
			const { href, label } = TABLES.birdOrders.listItem(
				BIRD_ORDER_PELECANIFORMES,
			);

			expect(label).toEqual(BIRD_ORDER_PELECANIFORMES.commonName);
			expect(href).toStrictEqual({
				pathname: "/birds/orders/[id]",
				params: { id: BIRD_ORDER_PELECANIFORMES.$id },
			});
		});

		test("returns bird order details heading text and description list", () => {
			const { headingText, descriptionList } = TABLES.birdOrders.details(
				BIRD_ORDER_PELECANIFORMES,
			);

			expect(headingText).toEqual(
				`Bird Order Details: ${BIRD_ORDER_PELECANIFORMES.commonName}`,
			);
			expect(descriptionList).toStrictEqual(BIRD_ORDER_DESCRIPTION_LIST);
		});
	});

	describe("sightings record", () => {
		test("returns sighting list item href and label", () => {
			const { href, label } = TABLES.sightings.listItem(SIGHTING_GREEN_HERON);

			expect(label).toEqual(SIGHTING_GREEN_HERON.bird?.commonName);
			expect(href).toStrictEqual({
				pathname: "/sightings/[id]",
				params: { id: SIGHTING_GREEN_HERON.$id },
			});
		});

		test("returns sighting heading text and description list", () => {
			const { headingText, descriptionList } =
				TABLES.sightings.details(SIGHTING_GREEN_HERON);

			expect(headingText).toEqual(
				`Sighting Details: ${SIGHTING_GREEN_HERON.bird?.commonName}`,
			);
			expect(descriptionList).toStrictEqual([
				{ label: "Species", details: SIGHTING_GREEN_HERON.bird?.commonName },
				{ label: "Notes", details: SIGHTING_GREEN_HERON.notes },
			]);
		});

		test("list item with null bird relation shows alternate text", () => {
			const { label } = TABLES.sightings.listItem(
				MOCK_SIGHTING_ROW_WITH_NULL_BIRD,
			);

			expect(label).toEqual(DISPLAY_MESSAGES.UNKNOWN_BIRD);
		});

		test("sighting details with null bird relation shows alternate text", () => {
			const { headingText, descriptionList } = TABLES.sightings.details(
				MOCK_SIGHTING_ROW_WITH_NULL_BIRD,
			);

			expect(headingText).toEqual(
				`Sighting Details: ${DISPLAY_MESSAGES.UNKNOWN_BIRD}`,
			);
			expect(descriptionList).toStrictEqual([
				{ label: "Species", details: DISPLAY_MESSAGES.UNKNOWN_BIRD },
				{
					label: "Notes",
					details: MOCK_SIGHTING_ROW_WITH_NULL_BIRD.notes,
				},
			]);
		});

		test("sighting details with no note shows alternate text", () => {
			const { descriptionList } = TABLES.sightings.details(
				MOCK_SIGHTING_ROW_WITH_NULL_NOTES,
			);

			expect(descriptionList).toStrictEqual([
				{
					label: "Species",
					details: BIRD_GREEN_HERON.commonName,
				},
				{ label: "Notes", details: DISPLAY_MESSAGES.NO_NOTE },
			]);
		});
	});
});
