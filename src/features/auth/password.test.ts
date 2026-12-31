import { expect, test } from "vitest";
import { passwordError, passwordRules } from "#/features/auth/password";

const personal = ["Ana", "José Souza", "contato.az@example.com"];

test.each([
	["girassol", undefined],
	["1234567", "A senha precisa ter pelo menos 8 caracteres"],
	["12345678", "A senha não pode ter só números"],
	["SOUZA-2026", "A senha é muito parecida com seu nome ou e-mail"],
	["jose12345", "A senha é muito parecida com seu nome ou e-mail"],
	["contato.az1", "A senha é muito parecida com seu nome ou e-mail"],
	// A short name only counts when it is the whole word.
	["ana12345", "A senha é muito parecida com seu nome ou e-mail"],
	["banana123", undefined],
	// Everybody can use the name of the e-mail service.
	["example123", undefined],
])("%s: %s", (password, error) => {
	expect(passwordError(passwordRules(password, personal))).toBe(error);
});

test("no rule is met before the user types", () => {
	const rules = passwordRules("", personal);
	expect(rules.filter(({ isMet }) => isMet)).toEqual([]);
});

test("ignores names that are not filled in yet", () => {
	expect(passwordError(passwordRules("girassol", ["", " "]))).toBeUndefined();
});
