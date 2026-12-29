import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test } from "vitest";
import { server } from "#/core/api/custom/server";
import { renderWithRouter } from "#/core/testing/render";
import { CalendarList } from "#/features/calendars/components/calendar-list";

// The fake calendars are kept between tests, so each test uses its own.
const click = async (name: string) =>
	fireEvent.click(await screen.findByRole("button", { name }));
const fill = (label: string, value: string) =>
	fireEvent.change(screen.getByLabelText(label), { target: { value } });
const card = async (name: string) => {
	const heading = await screen.findByRole("heading", { name });
	const item = heading.closest("li");
	if (!item) throw new Error(`${name} is not in the list`);
	return item;
};

test("adds a calendar, which starts with no bookings", async () => {
	renderWithRouter(<CalendarList />);

	await click("Adicionar calendário");
	await screen.findByRole("dialog");
	fill("Nome", "Aulas de violão");
	fill("Primeiro dia", "2027-02-01");
	fill("Último dia", "2027-05-31");
	await click("Salvar");

	const added = await card("Aulas de violão");
	expect(added.textContent).toContain("01/02/2027 a 31/05/2027");
	expect(added.textContent).toContain("0agendamentos");
	await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("edits the name and the open days", async () => {
	renderWithRouter(<CalendarList />);
	expect((await card("Barbearia do Centro")).textContent).toContain(
		"12agendamentos",
	);

	await click("Editar Barbearia do Centro");
	await screen.findByRole("dialog");
	fill("Nome", "Barbearia Nova");
	fireEvent.click(screen.getByLabelText("Abre nos fins de semana"));
	await click("6 janeiro 2027");
	await click("Salvar");

	expect((await card("Barbearia Nova")).textContent).toContain(
		"Todos os dias, menos 3 dias fechados",
	);
	expect(screen.queryByText("Barbearia do Centro")).toBeNull();
});

test("deletes a calendar only after confirming", async () => {
	renderWithRouter(<CalendarList />);

	await click("Excluir Consultas de verão");
	const dialog = await screen.findByRole("dialog");
	expect(dialog.textContent).toContain("1 agendamento de clientes");
	fireEvent.click(within(dialog).getByRole("button", { name: "Cancelar" }));
	await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	await card("Consultas de verão");

	await click("Excluir Consultas de verão");
	await click("Excluir calendário");
	await waitFor(() =>
		expect(screen.queryByText("Consultas de verão")).toBeNull(),
	);
});

test("says when there are no calendars", async () => {
	server.use(http.get("/api/calendars/", () => HttpResponse.json([])));
	renderWithRouter(<CalendarList />);

	expect(
		await screen.findByText("Você ainda não tem calendários."),
	).toBeDefined();
});
