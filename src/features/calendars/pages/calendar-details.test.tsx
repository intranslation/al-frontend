import { fireEvent, screen, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { renderWithRouter } from "#/core/testing/render";
import { CalendarDetails } from "#/features/calendars/pages/calendar-details";

afterEach(() => vi.useRealTimers());

test("shows which days are booked, available and closed", async () => {
	renderWithRouter(<CalendarDetails calendarId={2} />);

	// It opens on today's month. Go back to December if needed.
	const month = await screen.findByRole("heading", { name: /20\d\d$/ });
	for (let i = 0; i < 4 && month.textContent !== "dezembro 2026"; i++) {
		fireEvent.click(screen.getByRole("button", { name: "Mês anterior" }));
	}

	expect(screen.getByLabelText(/^15 dezembro 2026, Agendado/)).toBeDefined();
	expect(screen.getByLabelText(/^21 dezembro 2026, Disponível/)).toBeDefined();
	expect(screen.getByLabelText(/^25 dezembro 2026, Fechado/)).toBeDefined();
});

test("shows the numbers of the month on the screen", async () => {
	vi.useFakeTimers({ toFake: ["Date"], now: new Date("2027-01-10T12:00:00") });
	server.use(
		http.get("/api/calendars/1/", () =>
			HttpResponse.json({
				id: 1,
				name: "Barbearia",
				start_date: "2027-01-01",
				end_date: "2027-06-30",
				blocked_days: ["weekends", "holidays"],
				closed_dates: [],
				holiday_dates: ["2027-01-01"],
				booked_dates: ["2027-01-04", "2027-01-05"],
			}),
		),
		http.get("/api/calendars/1/kpis/", () =>
			HttpResponse.json([
				{
					month: "2027-01",
					income_realized: "120.00",
					income_to_be_realized: "34.50",
					booked_days: 2,
					booked_days_growth: null,
				},
			]),
		),
	);
	renderWithRouter(<CalendarDetails calendarId={1} />);
	await screen.findByRole("heading", { name: "janeiro 2027" });

	expect(await screen.findByText(/120,00/)).toBeDefined();
	expect(screen.getByText(/34,50/)).toBeDefined();
	expect(screen.getByText("2 dias")).toBeDefined();
	// 2 of the 20 open days.
	expect(screen.getByText("10%")).toBeDefined();

	fireEvent.click(screen.getByRole("button", { name: "Próximo mês" }));
	expect(screen.getByText("0 dias")).toBeDefined();
	expect(screen.getByText("-10 p.p. vs. jan")).toBeDefined();
});

test("closes weekends and holidays with the pencil button", async () => {
	renderWithRouter(<CalendarDetails calendarId={2} />);
	fireEvent.click(
		await screen.findByRole("button", { name: "Editar calendário" }),
	);
	await screen.findByRole("dialog");

	fireEvent.click(screen.getByLabelText("Abre nos fins de semana"));
	fireEvent.click(screen.getByLabelText("Abre nos feriados nacionais"));
	fireEvent.change(screen.getByLabelText("Primeiro dia"), {
		target: { value: "2026-11-01" },
	});
	fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
	await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

	const month = screen.getByRole("heading", { name: /20\d\d$/ });
	for (let i = 0; i < 5 && month.textContent !== "novembro 2026"; i++) {
		fireEvent.click(screen.getByRole("button", { name: "Mês anterior" }));
	}
	expect(screen.getByLabelText(/^19 novembro 2026, Disponível/)).toBeDefined();
	// A holiday on a Friday, and the Saturday after it.
	expect(screen.getByLabelText(/^20 novembro 2026, Fechado/)).toBeDefined();
	expect(screen.getByLabelText(/^21 novembro 2026, Fechado/)).toBeDefined();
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
