import { expect, test } from "vitest";
import { connectedSides } from "#/core/components/calendar-look";

// January 2027 starts on a Friday and ends on a Sunday.
const booked = [
	"2026-12-31",
	"2027-01-01",
	"2027-01-05",
	"2027-01-06",
	"2027-01-07",
	"2027-01-09",
	"2027-01-10",
	"2027-01-20",
];
const sides = (day: string) => connectedSides(day, (d) => booked.includes(d));

test("connects days in a row", () => {
	expect(sides("2027-01-05")).toEqual({ left: false, right: true });
	expect(sides("2027-01-06")).toEqual({ left: true, right: true });
	expect(sides("2027-01-07")).toEqual({ left: true, right: false });
});

test("leaves a day alone when its neighbors are not connected", () => {
	expect(sides("2027-01-20")).toEqual({ left: false, right: false });
	expect(sides("2027-01-08")).toEqual({ left: false, right: false });
});

test("does not connect a Saturday to the Sunday of the next week", () => {
	expect(sides("2027-01-09")).toEqual({ left: false, right: false });
	expect(sides("2027-01-10")).toEqual({ left: false, right: false });
});

test("does not connect different months", () => {
	expect(sides("2026-12-31")).toEqual({ left: false, right: false });
	expect(sides("2027-01-01")).toEqual({ left: false, right: false });
});
