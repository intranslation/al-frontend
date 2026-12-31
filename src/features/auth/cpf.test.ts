import { expect, test } from "vitest";
import { formatCpf, isCpf } from "#/features/auth/cpf";

test.each([
	["", ""],
	["529", "529"],
	["5299", "529.9"],
	["529982247", "529.982.247"],
	["5299822472", "529.982.247-2"],
	["529.982.247-259", "529.982.247-25"],
	// Deleting from the end must not get stuck on a symbol.
	["529.982.247-", "529.982.247"],
	["529.", "529"],
])("formats %j as %j", (typed, formatted) => {
	expect(formatCpf(typed)).toBe(formatted);
});

test.each([
	["529.982.247-25", true],
	["11144477735", true],
	["529.982.247-24", false],
	["529.982.247-15", false],
	["529.982.247-2", false],
	["111.111.111-11", false],
	["", false],
])("%j is a CPF: %s", (cpf, valid) => {
	expect(isCpf(cpf)).toBe(valid);
});
