import { renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { TestProviders } from "#/core/testing/providers";
import { useCalendarDays } from "#/features/calendars/hooks/use-calendar-days";

const calendar = {
	id: 7,
	name: "Barbearia",
	start_date: "2027-01-04",
	end_date: "2027-01-29",
	open_on_weekends: false,
	closed_days: ["2027-01-06", "2027-01-07"],
	bookings_count: 2,
};

beforeEach(() => vi.useFakeTimers({ toFake: ["Date"] }));
afterEach(() => vi.useRealTimers());

function setup(status = 200) {
	server.use(
		http.get("/api/calendars/7/booked-days/", () =>
			HttpResponse.json(["2027-01-05", "2027-01-06"], { status }),
		),
	);
	return renderHook(() => useCalendarDays(calendar), {
		wrapper: TestProviders,
	}).result;
}

test("tells booked, available and closed days apart", async () => {
	const days = setup();
	await waitFor(() => expect(days.current.isPending).toBe(false));
	const { statusOf } = days.current;

	expect(statusOf("2027-01-04")).toBe("available");
	expect(statusOf("2027-01-05")).toBe("booked");
	// The owner closed this day, but someone had already booked it.
	expect(statusOf("2027-01-06")).toBe("booked");
	expect(statusOf("2027-01-07")).toBe("closed");
	// A Saturday.
	expect(statusOf("2027-01-09")).toBe("closed");
	// Mondays, before the first day and after the last.
	expect(statusOf("2026-12-28")).toBe("closed");
	expect(statusOf("2027-02-01")).toBe("closed");
});

test.each([
	["2026-12-28", "2027-01-04"],
	["2027-01-10", "2027-01-10"],
	["2027-03-01", "2027-01-29"],
])("on %s, opens on %s", (today, initialDay) => {
	vi.setSystemTime(`${today}T12:00:00`);

	expect(setup().current.initialDay).toBe(initialDay);
});

test("reports when the booked days don't load", async () => {
	const days = setup(500);

	await waitFor(() => expect(days.current.isError).toBe(true));
});
