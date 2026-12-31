import { screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderWithRouter } from "#/core/testing/render";
import { Home } from "#/features/home/pages/home";

test.each(["Entrar", "Começar agora"])("%j goes to the login", async (name) => {
	renderWithRouter(<Home />);

	for (const link of await screen.findAllByRole("link", { name })) {
		expect(link.getAttribute("href")).toBe("/login");
	}
});
