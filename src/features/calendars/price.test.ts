import { expect, test } from "vitest";
import { formatPrice, parsePrice } from "#/features/calendars/price";

// Intl separates the symbol with a space that doesn't break the line.
const format = (cents: number) => formatPrice(cents).replace(/\s/g, " ");

test.each([
	["", null],
	["R$ ", null],
	["3", 3],
	["R$ 35,00", 3500],
	["R$ 1.234,56", 123456],
])("reads %j as %j cents", (typed, cents) => {
	expect(parsePrice(typed)).toBe(cents);
});

test("formats cents as reais", () => {
	expect(format(0)).toBe("R$ 0,00");
	expect(format(123456)).toBe("R$ 1.234,56");
});
