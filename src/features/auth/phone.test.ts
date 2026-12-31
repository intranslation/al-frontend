import { expect, test } from "vitest";
import { formatPhone, fromApiPhone, toApiPhone } from "#/features/auth/phone";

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

test("adds the country code for the API, and hides it in the forms", () => {
	expect(toApiPhone("(11) 91234-5678")).toBe("+5511912345678");
	expect(fromApiPhone("+5511912345678")).toBe("(11) 91234-5678");
	// Area code 55 is not the country code.
	expect(fromApiPhone("+5555912345678")).toBe("(55) 91234-5678");
	expect(fromApiPhone("")).toBe("");
});
