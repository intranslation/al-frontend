import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { TestProviders } from "#/core/testing/providers";
import { useLogin } from "#/features/auth/hooks/use-login";

const url = "/api/auth/login/";

function setup(email: string, password: string) {
	const onSuccess = vi.fn();
	const { result } = renderHook(() => useLogin({ onSuccess }), {
		wrapper: TestProviders,
	});
	act(() => result.current.setValue("email", email));
	act(() => result.current.setValue("password", password));
	act(() => result.current.submit());
	return { login: result, onSuccess };
}

test("sends the e-mail without spaces, and the password as typed", async () => {
	const sent = vi.fn();
	server.use(
		http.post(url, async ({ request }) => {
			sent(await request.json());
			return HttpResponse.json({});
		}),
	);

	const { onSuccess } = setup(" ana@example.com ", " senha ");

	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith({
		email: "ana@example.com",
		password: " senha ",
	});
});

test.each([
	["", "", "Informe seu e-mail", "Informe sua senha"],
	["ana@", "senha", "Informe um e-mail válido", undefined],
])("rejects e-mail %j with password %j", (email, password, emailError, passwordError) => {
	const { login, onSuccess } = setup(email, password);

	expect(login.current.errors.email).toBe(emailError);
	expect(login.current.errors.password).toBe(passwordError);
	expect(login.current.isPending).toBe(false);
	expect(onSuccess).not.toHaveBeenCalled();
});

test.each([
	[401, "E-mail ou senha incorretos"],
	[500, "Não foi possível entrar. Tente novamente."],
])("explains a %i answer", async (status, message) => {
	server.use(http.post(url, () => new HttpResponse(null, { status })));

	const { login, onSuccess } = setup("ana@example.com", "senha");

	await waitFor(() => expect(login.current.failure).toBe(message));
	expect(onSuccess).not.toHaveBeenCalled();
});
