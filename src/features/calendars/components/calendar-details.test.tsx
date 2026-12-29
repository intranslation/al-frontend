import { fireEvent, screen, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderWithRouter } from "#/core/testing/render";
import { CalendarDetails } from "#/features/calendars/components/calendar-details";

test("shows which days are booked, available and closed", async () => {
	renderWithRouter(<CalendarDetails calendarId={2} />);

	// The only booking is on the first day. Go back to its month if needed.
	const title = await screen.findByText(/^\w+ 20\d\d$/);
	for (let i = 0; i < 4 && !/dezembro 2026/i.test(title.textContent); i++) {
		fireEvent.click(screen.getByRole("button", { name: "Mês anterior" }));
	}

	expect(screen.getByLabelText(/^15 dezembro 2026, Agendado/)).toBeDefined();
	expect(screen.getByLabelText(/^17 dezembro 2026, Disponível/)).toBeDefined();
	expect(screen.getByLabelText(/^25 dezembro 2026, Fechado/)).toBeDefined();
});

test("adds, edits, disables and removes an optional", async () => {
	renderWithRouter(<CalendarDetails calendarId={1} />);
	const click = async (role: string, name: string) =>
		fireEvent.click(await screen.findByRole(role, { name }));
	const fill = (label: string, value: string) =>
		fireEvent.change(screen.getByLabelText(label), { target: { value } });

	await click("button", "Adicionar opcional");
	await screen.findByRole("dialog");
	fill("Nome", "Sobrancelha");
	fill("Preço", "1550");
	await click("button", "Salvar");
	const isEnabled = async () =>
		(
			await screen.findByRole<HTMLInputElement>("switch", {
				name: "Ativar Sobrancelha",
			})
		).checked;
	expect(await isEnabled()).toBe(true);
	expect(screen.getByText(/R\$\s15,50/)).toBeDefined();

	await click("button", "Ações de Sobrancelha");
	await click("menuitem", "Editar");
	await screen.findByRole("dialog");
	fill("Descrição (opcional)", "Com pinça");
	await click("button", "Salvar");
	expect(await screen.findByText("Com pinça")).toBeDefined();
	await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

	await click("switch", "Ativar Sobrancelha");
	await waitFor(async () => expect(await isEnabled()).toBe(false));

	await click("button", "Ações de Sobrancelha");
	await click("menuitem", "Remover");
	await waitFor(() => expect(screen.queryByText("Sobrancelha")).toBeNull());
	expect(screen.getByText("Barba")).toBeDefined();
});

test("says when the calendar doesn't exist", async () => {
	renderWithRouter(<CalendarDetails calendarId={999} />);

	expect(await screen.findByText("Este calendário não existe.")).toBeDefined();
});
