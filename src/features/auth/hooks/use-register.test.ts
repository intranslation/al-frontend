import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { TestProviders } from "#/core/testing/providers";
import { useRegister } from "#/features/auth/hooks/use-register";

const url = "/_allauth/browser/v1/auth/signup";
const valid = {
	firstName: "Bia ",
	lastName: "Lima",
	email: "bia@example.com",
	password: "folhinha123",
	passwordConfirmation: "folhinha123",
	emailConsent: true,
	dataConsent: true,
};

function setup(changes: Partial<typeof valid> = {}) {
	const { result } = renderHook(() => useRegister(), {
		wrapper: TestProviders,
	});
	const { setValue } = result.current;
	const values = { ...valid, ...changes };
	act(() => {
		setValue("firstName", values.firstName);
		setValue("lastName", values.lastName);
		setValue("email", values.email);
		setValue("password", values.password);
		setValue("passwordConfirmation", values.passwordConfirmation);
		setValue("emailConsent", values.emailConsent);
		setValue("dataConsent", values.dataConsent);
	});
	act(() => result.current.submit());
	return result;
}

test.each([
	true,
	false,
])("sends the account, with e-mail consent %s", async (emailConsent) => {
	const sent = vi.fn();
	server.use(
		http.post(url, async ({ request }) => {
			sent(await request.json());
			return HttpResponse.json({});
		}),
	);

	setup({ emailConsent });

	await waitFor(() => expect(sent).toHaveBeenCalled());
	expect(sent).toHaveBeenCalledExactlyOnceWith({
		first_name: "Bia",
		last_name: "Lima",
		email: "bia@example.com",
		password: "folhinha123",
		data_consent: true,
		email_consent: emailConsent,
	});
});

test.each([
	["firstName", { firstName: " " }, "Informe seu nome"],
	["lastName", { lastName: " " }, "Informe seu sobrenome"],
	["email", { email: "bia" }, "Informe um e-mail válido"],
	[
		"password",
		{ password: "1234567", passwordConfirmation: "1234567" },
		"A senha precisa ter pelo menos 8 caracteres",
	],
	[
		"password",
		{ password: "bia12345", passwordConfirmation: "bia12345" },
		"A senha é muito parecida com seu nome ou e-mail",
	],
	[
		"passwordConfirmation",
		{ passwordConfirmation: "folhinha124" },
		"As senhas não são iguais",
	],
	[
		"dataConsent",
		{ dataConsent: false },
		"É preciso concordar para criar a conta",
	],
] as const)("rejects an invalid %s", (field, changes, message) => {
	const register = setup(changes);

	expect(register.current.errors).toEqual({ [field]: message });
	expect(register.current.isPending).toBe(false);
});

test.each([
	["email", "email_taken", "Este e-mail já tem uma conta"],
	["email", "invalid", "Informe um e-mail válido"],
	[
		"password",
		"password_too_common",
		"Esta senha é muito comum. Escolha outra",
	],
	["password", "other", "Escolha uma senha mais difícil de adivinhar"],
])("points to the %s refused as %s", async (param, code, message) => {
	const errors = [{ param, code, message: "In English" }];
	server.use(
		http.post(url, () => HttpResponse.json({ errors }, { status: 400 })),
	);

	const register = setup();

	await waitFor(() =>
		expect(register.current.errors).toEqual({ [param]: message }),
	);
	expect(register.current.failure).toBeNull();
});

test("says when the e-mail must be confirmed", async () => {
	const data = { flows: [{ id: "verify_email", is_pending: true }] };
	server.use(
		http.post(url, () => HttpResponse.json({ data }, { status: 401 })),
	);

	const register = setup();

	await waitFor(() => expect(register.current.needsConfirmation).toBe(true));
	expect(register.current.failure).toBeNull();
});

test("explains when the server fails", async () => {
	server.use(http.post(url, () => new HttpResponse(null, { status: 500 })));

	const register = setup();

	await waitFor(() =>
		expect(register.current.failure).toBe(
			"Não foi possível criar a conta. Tente novamente.",
		),
	);
});

test("says which password rules are met", () => {
	const register = setup({ password: "12345678" });

	expect(register.current.passwordRules.map(({ isMet }) => isMet)).toEqual([
		true,
		false,
		true,
	]);
});
