import { fireEvent, screen, within } from "@testing-library/react";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { HttpResponse, http } from "msw/http";
import { expect, test } from "vitest";
import { server } from "#/core/api/custom/server";
import { renderWithProviders } from "#/core/testing/render";
import { BookingFlow } from "#/features/booking/components/booking-flow";

const url = "/api/bookings/booked-days/";
// Next month, so every day is in the future and on the same screen.
const month = dayjs().add(1, "month").startOf("month").locale("pt-br");
const day = (number: number) => month.date(number);

const click = (name: string) =>
	fireEvent.click(screen.getByRole("button", { name }));
const clickDay = (number: number) => click(day(number).format("D MMMM YYYY"));

async function openNextMonth() {
	fireEvent.click(await screen.findByRole("button", { name: "Próximo mês" }));
}

test("books several days, from the calendar to the payment", async () => {
	server.use(http.get(url, () => HttpResponse.json([])));
	renderWithProviders(<BookingFlow />);
	await openNextMonth();
	expect(screen.queryByRole("button", { name: /Confirmar/ })).toBeNull();

	clickDay(10);
	expect(
		screen.getByRole("button", { name: "Confirmar este dia" }),
	).toBeDefined();
	clickDay(12);
	click("Confirmar 2 dias");

	expect(screen.getByRole("heading", { name: "Opcionais" })).toBeDefined();
	click("Continuar");

	const chosen = within(screen.getByRole("list", { name: "Dias escolhidos" }));
	expect(
		chosen.getAllByRole("listitem").map((item) => item.textContent),
	).toEqual([
		expect.stringContaining(day(10).format("D [de] MMMM")),
		expect.stringContaining(day(12).format("D [de] MMMM")),
	]);
	click("Pagar");

	expect(
		screen.getByRole("heading", { name: "Reserva concluída" }),
	).toBeDefined();
});

test("shows a booked day and doesn't let the user pick it", async () => {
	server.use(
		http.get(url, () => HttpResponse.json([day(10).format("YYYY-MM-DD")])),
	);
	renderWithProviders(<BookingFlow />);
	await openNextMonth();

	const booked = screen.getByRole<HTMLButtonElement>("button", {
		name: `${day(10).format("D MMMM YYYY")}, reservado`,
	});

	expect(booked.disabled).toBe(true);
});

test("shows an error and loads the days after trying again", async () => {
	server.use(
		http.get(url, () => new HttpResponse(null, { status: 500 }), {
			once: true,
		}),
	);
	renderWithProviders(<BookingFlow />);

	expect(
		await screen.findByText("Não foi possível carregar os dias disponíveis"),
	).toBeDefined();
	click("Tentar novamente");

	expect(
		await screen.findByRole("button", { name: "Próximo mês" }),
	).toBeDefined();
});
