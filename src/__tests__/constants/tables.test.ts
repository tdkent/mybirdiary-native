import { DISPLAY_MESSAGES } from "@/constants/messages";
import { TABLES } from "@/constants/tables";
import { BIRD_GREEN_HERON, SIGHTING_GREEN_HERON } from "@/test/fixtures";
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
				pathname: "/(app)/(tabs)/birds/[id]",
				params: { id: BIRD_GREEN_HERON.$id },
			});
		});
		test("returns bird details heading text and description list", () => {
			const { headingText, descriptionList } =
				TABLES.birds.details(BIRD_GREEN_HERON);

			expect(headingText).toEqual(
				`Bird Details: ${BIRD_GREEN_HERON.commonName}`,
			);
			expect(descriptionList).toStrictEqual([
				{ label: "Common Name", details: BIRD_GREEN_HERON.commonName },
				{ label: "Scientific Name", details: BIRD_GREEN_HERON.scientificName },
				{ label: "Description", details: BIRD_GREEN_HERON.description },
				{
					label: "Family",
					details: BIRD_GREEN_HERON.birdFamily.commonName,
					href: {
						pathname: "/(app)/(tabs)/birds/families/[id]",
						params: { id: BIRD_GREEN_HERON.birdFamily.$id },
					},
				},
			]);
		});
	});

	describe("sightings record", () => {
		test("returns sighting list item href and label", () => {
			const { href, label } = TABLES.sightings.listItem(SIGHTING_GREEN_HERON);

			expect(label).toEqual(SIGHTING_GREEN_HERON.bird?.commonName);
			expect(href).toStrictEqual({
				pathname: "/(app)/(tabs)/sightings/[id]",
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
