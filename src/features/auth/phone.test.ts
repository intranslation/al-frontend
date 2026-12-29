import { expect, test } from "vitest";
import { formatPhone } from "#/features/auth/phone";

test.each([
	["", ""],
	["11", "11"],
	["119", "(11) 9"],
	["1112345678", "(11) 1234-5678"],
	["11912345678", "(11) 91234-5678"],
	["(11) 91234-56789", "(11) 91234-5678"],
	// Deleting from the end must not get stuck on a bracket.
	["(11) ", "11"],
])("formats %j as %j", (typed, formatted) => {
	expect(formatPhone(typed)).toBe(formatted);
});
