import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { TestProviders } from "#/core/testing/providers";
import { useRegister } from "#/features/auth/hooks/use-register";

const url = "/api/auth/register/";
const valid = {
	name: "Bia Lima",
	email: "bia@example.com",
	phone: "(11) 91234-5678",
	password: "folhinha123",
	passwordConfirmation: "folhinha123",
	dataConsent: true,
};

function setup(changes: Partial<typeof valid> = {}) {
	const onSuccess = vi.fn();
	const { result } = renderHook(() => useRegister({ onSuccess }), {
		wrapper: TestProviders,
	});
	const { setValue } = result.current;
	const values = { ...valid, ...changes };
	act(() => {
		setValue("name", values.name);
		setValue("email", values.email);
		setValue("phone", values.phone);
		setValue("password", values.password);
		setValue("passwordConfirmation", values.passwordConfirmation);
		setValue("dataConsent", values.dataConsent);
	});
	act(() => result.current.submit());
	return { register: result, onSuccess };
}

test("sends the account with only the digits of the phone", async () => {
	const sent = vi.fn();
	server.use(
		http.post(url, async ({ request }) => {
			sent(await request.json());
			return HttpResponse.json({}, { status: 201 });
		}),
	);

	const { onSuccess } = setup();

	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith({
		name: "Bia Lima",
		email: "bia@example.com",
		phone: "11912345678",
		password: "folhinha123",
		data_consent: true,
	});
});

test.each([
	["name", { name: " " }, "Informe seu nome"],
	["email", { email: "bia" }, "Informe um e-mail válido"],
	["phone", { phone: "91234-5678" }, "Informe um telefone com DDD"],
	[
		"password",
		{ password: "1234567", passwordConfirmation: "1234567" },
		"A senha precisa ter pelo menos 8 caracteres",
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
	const { register, onSuccess } = setup(changes);

	expect(register.current.errors).toEqual({ [field]: message });
	expect(register.current.isPending).toBe(false);
	expect(onSuccess).not.toHaveBeenCalled();
});

test("points to the e-mail when it already has an account", async () => {
	server.use(http.post(url, () => new HttpResponse(null, { status: 409 })));

	const { register, onSuccess } = setup();

	await waitFor(() =>
		expect(register.current.errors.email).toBe("Este e-mail já tem uma conta"),
	);
	expect(register.current.failure).toBeNull();
	expect(onSuccess).not.toHaveBeenCalled();
});

test("explains when the server fails", async () => {
	server.use(http.post(url, () => new HttpResponse(null, { status: 500 })));

	const { register } = setup();

	await waitFor(() =>
		expect(register.current.failure).toBe(
			"Não foi possível criar a conta. Tente novamente.",
		),
	);
});
