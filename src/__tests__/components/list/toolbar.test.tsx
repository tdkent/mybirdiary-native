import { render, screen, userEvent } from "@testing-library/react-native";
import Toolbar from "@/components/list/toolbar";
import { MESSAGES } from "@/constants/messages";
import { TABLES } from "@/constants/tables";

jest.unmock("@/components/list/toolbar");
jest.mock("expo-router", () => ({
	...jest.requireActual("expo-router"),
	Stack: {
		Toolbar: jest.requireActual("@/test/stack-toolbar").MockStackToolbar,
	},
}));

const sortColumns = TABLES.birds.sortColumns;

describe("Toolbar", () => {
	test("displays the sort menu title", async () => {
		await render(
			<Toolbar
				sortColumns={sortColumns}
				sort={sortColumns[0]}
				setSort={jest.fn()}
			/>,
		);

		expect(screen.getByText(MESSAGES.common.sort.title)).toBeOnTheScreen();
	});

	test("displays one menu item per sort option", async () => {
		await render(
			<Toolbar
				sortColumns={sortColumns}
				sort={sortColumns[0]}
				setSort={jest.fn()}
			/>,
		);

		expect(screen.getAllByRole("radio")).toHaveLength(sortColumns.length);
		for (const { label } of sortColumns) {
			expect(screen.getByRole("radio", { name: label })).toBeOnTheScreen();
		}
	});

	test("checks only the current sort option", async () => {
		const current = sortColumns[2];

		await render(
			<Toolbar sortColumns={sortColumns} sort={current} setSort={jest.fn()} />,
		);

		for (const { id, label } of sortColumns) {
			const item = screen.getByRole("radio", { name: label });
			if (id === current.id) {
				expect(item).toBeChecked();
			} else {
				expect(item).not.toBeChecked();
			}
		}
	});

	test("pressing a menu item calls setSort with that sort option", async () => {
		const setSort = jest.fn();
		const pressed = sortColumns[1];

		await render(
			<Toolbar
				sortColumns={sortColumns}
				sort={sortColumns[0]}
				setSort={setSort}
			/>,
		);
		await userEvent
			.setup()
			.press(screen.getByRole("radio", { name: pressed.label }));

		expect(setSort).toHaveBeenCalledTimes(1);
		expect(setSort).toHaveBeenCalledWith(pressed);
	});
});
