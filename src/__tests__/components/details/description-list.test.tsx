import { render } from "@testing-library/react-native";
import DescriptionList from "@/components/details/description-list";
import { BIRD_DESCRIPTION_LIST } from "@/test/fixtures";

describe("DescriptionList", () => {
	test.each(BIRD_DESCRIPTION_LIST)(
		"displays $label and $details on screen",
		async ({ label, details }) => {
			const { getByText } = await render(
				<DescriptionList descriptionList={BIRD_DESCRIPTION_LIST} />,
			);

			expect(getByText(label)).toBeOnTheScreen();
			expect(getByText(details)).toBeOnTheScreen();
		},
	);
});
