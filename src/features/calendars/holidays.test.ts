import { expect, test } from "vitest";
import { isHoliday } from "#/features/calendars/holidays";

test.each([
	"2027-01-01",
	"2027-11-20",
	"2026-12-25",
	// Good Fridays
	"2024-03-29",
	"2025-04-18",
	"2026-04-03",
	"2027-03-26",
	"2038-04-23",
])("%s is a holiday", (day) => {
	expect(isHoliday(day)).toBe(true);
});

test.each([
	"2027-01-02",
	// Good Friday of the year before
	"2027-04-03",
	// Carnival and Corpus Christi are optional
	"2027-02-09",
	"2027-05-27",
])("%s is not a holiday", (day) => {
	expect(isHoliday(day)).toBe(false);
});
