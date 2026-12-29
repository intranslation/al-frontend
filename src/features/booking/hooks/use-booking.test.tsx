import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import dayjs from "dayjs";
import { HttpResponse, http } from "msw/http";
import { expect, test } from "vitest";
import { server } from "#/core/api/custom/server";
import { useBooking } from "#/features/booking/hooks/use-booking";

const url = "/api/bookings/booked-days/";
const inDays = (days: number) => dayjs().add(days, "day").format("YYYY-MM-DD");

function renderBooking() {
	const client = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return renderHook(() => useBooking(), {
		wrapper: ({ children }) => (
			<QueryClientProvider client={client}>{children}</QueryClientProvider>
		),
	}).result;
}

async function renderLoadedBooking(bookedDays: string[] = []) {
	server.use(http.get(url, () => HttpResponse.json(bookedDays)));
	const booking = renderBooking();
	await waitFor(() => expect(booking.current.bookedDays.isSuccess).toBe(true));
	return booking;
}

test("keeps several days, in date order", async () => {
	const booking = await renderLoadedBooking();

	act(() => booking.current.selectDays([inDays(5), inDays(1)]));

	expect(booking.current.days).toEqual([inDays(1), inDays(5)]);
});

test("ignores booked and past days, but accepts today", async () => {
	const booking = await renderLoadedBooking([inDays(2)]);

	act(() =>
		booking.current.selectDays([inDays(-1), inDays(0), inDays(2), inDays(3)]),
	);

	expect(booking.current.days).toEqual([inDays(0), inDays(3)]);
});

test("accepts no day until it knows which ones are booked", async () => {
	server.use(http.get(url, () => new HttpResponse(null, { status: 500 })));
	const booking = renderBooking();
	await waitFor(() => expect(booking.current.bookedDays.isError).toBe(true));

	act(() => booking.current.selectDays([inDays(1)]));

	expect(booking.current.days).toEqual([]);
});

test("doesn't leave the calendar without a day", async () => {
	const booking = await renderLoadedBooking();

	act(() => booking.current.goNext());
	expect(booking.current.step).toBe("calendar");

	act(() => booking.current.selectDays([inDays(1)]));
	act(() => booking.current.clearDays());
	act(() => booking.current.goNext());
	expect(booking.current.step).toBe("calendar");
});

test("goes through the steps in order and keeps the days when going back", async () => {
	const booking = await renderLoadedBooking();
	act(() => booking.current.selectDays([inDays(1)]));

	act(() => booking.current.goNext());
	expect(booking.current.step).toBe("extras");
	act(() => booking.current.goNext());
	expect(booking.current.step).toBe("payment");

	act(() => booking.current.goBack());
	act(() => booking.current.goBack());
	expect(booking.current.step).toBe("calendar");
	expect(booking.current.days).toEqual([inDays(1)]);
});

test("can't go back or forward once the booking is done", async () => {
	const booking = await renderLoadedBooking();
	act(() => booking.current.selectDays([inDays(1)]));
	act(() => booking.current.goNext());
	act(() => booking.current.goNext());
	act(() => booking.current.goNext());
	expect(booking.current.step).toBe("done");

	act(() => booking.current.goBack());
	act(() => booking.current.goNext());
	expect(booking.current.step).toBe("done");
});
