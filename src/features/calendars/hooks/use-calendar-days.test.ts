import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import type { CalendarDetails } from "#/core/api/generated/models";
import { useCalendarDays } from "#/features/calendars/hooks/use-calendar-days";

const calendar: CalendarDetails = {
	id: 7,
	name: "Barbearia",
	start_date: "2027-01-04",
	end_date: "2027-01-29",
	blocked_days: ["weekends"],
	closed_dates: ["2027-01-06", "2027-01-07"],
	booked_dates: ["2027-01-05", "2027-01-06"],
};

beforeEach(() => vi.useFakeTimers({ toFake: ["Date"] }));
afterEach(() => vi.useRealTimers());

const setup = (changes?: Partial<CalendarDetails>) =>
	renderHook(() => useCalendarDays({ ...calendar, ...changes })).result.current;

test("tells booked, available and closed days apart", () => {
	const { statusOf } = setup();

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

test("uses the holidays of the API, only when they are closed", () => {
	const holiday_dates = ["2027-01-20"];

	const closed = setup({ holiday_dates, blocked_days: ["holidays"] });
	expect(closed.statusOf("2027-01-20")).toBe("closed");
	expect(closed.statusOf("2027-01-21")).toBe("available");
	expect(setup({ holiday_dates }).statusOf("2027-01-20")).toBe("available");
});

test.each([
	["2026-12-28", "2027-01-04"],
	["2027-01-10", "2027-01-10"],
	["2027-03-01", "2027-01-29"],
])("on %s, opens on %s", (today, initialDay) => {
	vi.setSystemTime(`${today}T12:00:00`);

	expect(setup().initialDay).toBe(initialDay);
});
