import { renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test } from "vitest";
import { server } from "#/core/api/custom/server";
import type { CalendarDetails } from "#/core/api/generated/models";
import { TestProviders } from "#/core/testing/providers";
import { useMonthKpis } from "#/features/calendars/hooks/use-month-kpis";

// Open for 10 days in January, 20 in February, and none in the other months.
const calendar: CalendarDetails = {
	id: 7,
	name: "Barbearia",
	start_date: "2027-01-22",
	end_date: "2027-02-20",
	blocked_days: [],
	closed_dates: [],
	booked_dates: [
		"2027-01-30",
		"2027-02-01",
		"2027-02-02",
		"2027-02-03",
		"2027-02-04",
		"2027-02-20",
	],
};

async function setup(month: string, realized = "75.50", toCome = "24.50") {
	server.use(
		http.get("/api/calendars/7/kpis/", () =>
			HttpResponse.json([
				{
					month: "2027-01",
					income_realized: "10.00",
					income_to_be_realized: "0.00",
				},
				{
					month: "2027-02",
					income_realized: realized,
					income_to_be_realized: toCome,
				},
			]),
		),
	);
	const { result } = renderHook(() => useMonthKpis(calendar, month), {
		wrapper: TestProviders,
	});
	await waitFor(() => expect(result.current.isPending).toBe(false));
	return result.current;
}

test("compares the occupancy with the month before", async () => {
	const kpis = await setup("2027-02-15");

	// 5 of 20 days, after 1 of 10.
	expect(kpis.bookedDays).toBe(5);
	expect(kpis.occupancy).toBe(25);
	expect(kpis.occupancyChange).toBe(15);
});

test("has nothing to compare in the first month", async () => {
	const kpis = await setup("2027-01-31");

	expect(kpis.bookedDays).toBe(1);
	expect(kpis.occupancy).toBe(10);
	expect(kpis.occupancyChange).toBeNull();
});

test("has no occupancy and no money in a month outside the calendar", async () => {
	const kpis = await setup("2027-03-01");

	expect(kpis.bookedDays).toBe(0);
	expect(kpis.occupancy).toBeNull();
	expect(kpis.occupancyChange).toBeNull();
	expect(kpis.earned).toBe(0);
	expect(kpis.upcoming).toBe(0);
});

test.each([
	["75.50", "24.50", 7550, 2450, 76],
	["0.00", "50.00", 0, 5000, 0],
	["0.00", "0.00", 0, 0, 0],
])("with %s earned and %s to come, reads the money of the month", async (realized, toCome, earned, upcoming, earnedShare) => {
	const kpis = await setup("2027-02-15", realized, toCome);

	expect(kpis).toMatchObject({ earned, upcoming, earnedShare });
});
