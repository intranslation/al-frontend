import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { UserMenu } from "#/core/components/user-menu";
import { renderWithRouter } from "#/core/testing/render";

// The fake accounts only show with the mocks on, whatever `.env.local` says.
beforeEach(() => vi.stubEnv("VITE_API_MOCKS", "true"));
afterEach(() => vi.unstubAllEnvs());
// The fake login lives here.
afterEach(() => localStorage.clear());

const open = async () =>
	fireEvent.click(await screen.findByRole("button", { name: /^Usuário/ }));
const choose = async (name: string) =>
	fireEvent.click(await screen.findByRole("menuitem", { name }));

test("offers to log in, shows who is logged in, and logs out", async () => {
	renderWithRouter(<UserMenu />);
	await open();
	expect(await screen.findByRole("menuitem", { name: "Entrar" })).toBeDefined();

	await choose("Dono de calendário");
	await screen.findByRole("button", { name: "Usuário: Ana Souza" });
	await open();
	expect(await screen.findByText("ana@example.com")).toBeDefined();
	expect(screen.queryByRole("menuitem", { name: "Entrar" })).toBeNull();

	await choose("Sair");
	await open();
	expect(await screen.findByRole("menuitem", { name: "Entrar" })).toBeDefined();
	expect(screen.queryByText("Ana Souza")).toBeNull();
});

test("links to the pages each account can use", async () => {
	const link = (name: string) => screen.queryByRole("menuitem", { name });
	renderWithRouter(<UserMenu />);
	await open();
	await screen.findByRole("menuitem", { name: "Entrar" });
	expect(link("Minha conta")).toBeNull();

	await choose("Dono de calendário");
	await open();
	await screen.findByText("ana@example.com");
	expect(link("Calendários")?.getAttribute("href")).toBe("/calendars");
	expect(link("Minha conta")?.getAttribute("href")).toBe("/account");

	await choose("Usuário");
	await open();
	await screen.findByText("caio@example.com");
	expect(link("Calendários")).toBeNull();
	expect(link("Minha conta")).not.toBeNull();
});
