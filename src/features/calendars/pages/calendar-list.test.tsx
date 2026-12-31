import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { renderWithRouter } from "#/core/testing/render";
import { CalendarList } from "#/features/calendars/pages/calendar-list";

afterEach(() => vi.useRealTimers());

// The fake calendars are kept between tests, so each test uses its own.
const click = async (name: string) =>
	fireEvent.click(await screen.findByRole("button", { name }));
const choose = async (action: string, name: string) => {
	await click(`Ações de ${name}`);
	fireEvent.click(await screen.findByRole("menuitem", { name: action }));
};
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
	expect(added.textContent).toContain("Início01 fev 2027Fim31 mai 2027");
	expect(added.textContent).toContain("Próximos agendamentos0");
	await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("edits the name and the open days", async () => {
	// The form opens on the month of today.
	vi.useFakeTimers({ toFake: ["Date"], now: new Date("2026-12-10T12:00:00") });
	renderWithRouter(<CalendarList />);
	expect((await card("Barbearia do Centro")).textContent).toContain(
		"Próximos agendamentos5",
	);

	await choose("Editar", "Barbearia do Centro");
	await screen.findByRole("dialog");
	fireEvent.click(await screen.findByLabelText("Abre nos fins de semana"));
	fill("Nome", "Barbearia Nova");
	await click("2 dezembro 2026");
	await click("Salvar");

	expect((await card("Barbearia Nova")).textContent).toContain(
		"Todos os dias, menos feriados e 3 dias fechados",
	);
	expect(screen.queryByText("Barbearia do Centro")).toBeNull();
});

test("deletes a calendar only after confirming", async () => {
	renderWithRouter(<CalendarList />);

	await choose("Excluir", "Consultas de verão");
	const dialog = await screen.findByRole("dialog");
	expect(dialog.textContent).toContain("1 próximo agendamento");
	fireEvent.click(within(dialog).getByRole("button", { name: "Cancelar" }));
	await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	await card("Consultas de verão");

	await choose("Excluir", "Consultas de verão");
	await click("Excluir calendário");
	await waitFor(() =>
		expect(screen.queryByText("Consultas de verão")).toBeNull(),
	);
});

test("offers to create the first calendar when there are none", async () => {
	server.use(http.get("/api/calendars/", () => HttpResponse.json([])));
	renderWithRouter(<CalendarList />);

	expect(
		await screen.findByRole("heading", {
			name: "Você ainda não tem calendários",
		}),
	).toBeDefined();
	expect(
		screen.queryByRole("button", { name: "Adicionar calendário" }),
	).toBeNull();

	await click("Criar calendário");
	expect(await screen.findByRole("dialog")).toBeDefined();
});

test("shows the numbers of a calendar", async () => {
	server.use(
		http.get("/api/calendars/", () =>
			HttpResponse.json([
				{
					id: 8,
					name: "Quadra",
					start_date: "2027-01-01",
					end_date: "2027-01-31",
					upcoming_bookings: 2,
					available_days: 5,
					open_weekends: 3,
					income_this_month: "1430.50",
				},
			]),
		),
	);
	renderWithRouter(<CalendarList />);

	// Prices have a space that doesn't break the line.
	const text = (await card("Quadra")).textContent?.replaceAll("\u00a0", " ");
	expect(text).toContain("Início01 jan 2027Fim31 jan 2027");
	expect(text).toContain("Próximos agendamentos2");
	expect(text).toContain("Receita do mêsR$ 1.430,50");
	expect(text).toContain("Dias livres5");
	expect(text).toContain("Fins de semana livres3");
});
