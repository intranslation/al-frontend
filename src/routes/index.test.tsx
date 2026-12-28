import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Route } from "#/routes/index";

test("home page shows its heading", () => {
	const Home = Route.options.component;
	if (!Home) throw new Error("The home route has no component");

	render(<Home />);

	expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
		"Hello world",
	);
});
