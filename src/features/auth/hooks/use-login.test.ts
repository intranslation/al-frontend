import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { useSession } from "#/core/hooks/use-session";
import { TestProviders } from "#/core/testing/providers";
import { useLogin } from "#/features/auth/hooks/use-login";

const url = "/_allauth/browser/v1/auth/login";

// The fake login lives here.
afterEach(() => localStorage.clear());

function setup(email: string, password: string) {
	const { result } = renderHook(
		() => ({ ...useLogin(), user: useSession().user }),
		{ wrapper: TestProviders },
	);
	act(() => result.current.setValue("email", email));
	act(() => result.current.setValue("password", password));
	act(() => result.current.submit());
	return result;
}

test("sends the e-mail without spaces, and the password as typed", async () => {
	const sent = vi.fn();
	server.use(
		http.post(url, async ({ request }) => {
			sent(await request.json());
			return new HttpResponse(null, { status: 500 });
		}),
	);

	setup(" ana@example.com ", " senha ");

	await waitFor(() => expect(sent).toHaveBeenCalled());
	expect(sent).toHaveBeenCalledExactlyOnceWith({
		email: "ana@example.com",
		password: " senha ",
	});
});

test("logs in", async () => {
	const login = setup("ana@example.com", "folhinha123");

	await waitFor(() => expect(login.current.user?.display).toBe("Ana Souza"));
	expect(login.current.failure).toBeNull();
});

test.each([
	["", "", "Informe seu e-mail", "Informe sua senha"],
	["ana@", "senha", "Informe um e-mail válido", undefined],
])("rejects e-mail %j with password %j", (email, password, emailError, passwordError) => {
	const login = setup(email, password);

	expect(login.current.errors.email).toBe(emailError);
	expect(login.current.errors.password).toBe(passwordError);
	expect(login.current.isPending).toBe(false);
});

test.each([
	[400, {}, "E-mail ou senha incorretos"],
	[
		401,
		{ data: { flows: [{ id: "verify_email", is_pending: true }] } },
		"Confirme seu e-mail pelo link que enviamos, e depois entre.",
	],
	[429, {}, "Muitas tentativas. Espere um pouco e tente de novo."],
	[500, {}, "Não foi possível entrar. Tente novamente."],
])("explains a %i answer", async (status, body, message) => {
	server.use(http.post(url, () => HttpResponse.json(body, { status })));

	const login = setup("ana@example.com", "senha");

	await waitFor(() => expect(login.current.failure).toBe(message));
});
