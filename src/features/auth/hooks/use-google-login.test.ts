import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { TestProviders } from "#/core/testing/providers";
import { useGoogleLogin } from "#/features/auth/hooks/use-google-login";

const failed = "Não foi possível entrar com o Google. Tente novamente.";
const sent = vi.fn();

beforeEach(() => {
	vi.stubEnv("VITE_API_MOCKS", "false");
	// jsdom can't leave the page.
	vi.spyOn(HTMLFormElement.prototype, "submit").mockImplementation(function (
		this: HTMLFormElement,
	) {
		sent(this.method, this.action, Object.fromEntries(new FormData(this)));
	});
});
afterEach(() => {
	vi.unstubAllEnvs();
	vi.restoreAllMocks();
	sent.mockReset();
	// biome-ignore lint/suspicious/noDocumentCookie: jsdom has no Cookie Store.
	document.cookie = "csrftoken=; max-age=0";
});

const setup = (returnError?: string) =>
	renderHook(() => useGoogleLogin(returnError), { wrapper: TestProviders })
		.result;

test("sends the user to Google, and back to the login", async () => {
	// biome-ignore lint/suspicious/noDocumentCookie: jsdom has no Cookie Store.
	document.cookie = "csrftoken=abc";
	const google = setup();
	act(() => google.current.login());

	await waitFor(() => expect(sent).toHaveBeenCalledOnce());
	const { origin } = window.location;
	expect(sent).toHaveBeenCalledWith(
		"post",
		`${origin}/_allauth/browser/v1/auth/provider/redirect`,
		{
			provider: "google",
			process: "login",
			callback_url: `${origin}/login`,
			csrfmiddlewaretoken: "abc",
		},
	);
	expect(google.current.failure).toBeNull();
});

test("stays on the page when the API can't be reached", async () => {
	const google = setup();
	act(() => google.current.login());

	await waitFor(() => expect(google.current.failure).toBe(failed));
	expect(sent).not.toHaveBeenCalled();
});

test.each([
	[undefined, null],
	["cancelled", "Você cancelou o login do Google."],
	["unknown", failed],
])("explains coming back with the error %s", (returnError, message) => {
	expect(setup(returnError).current.failure).toBe(message);
});

test("explains that the e-mail already has an account", async () => {
	const data = { flows: [{ id: "provider_signup", is_pending: true }] };
	server.use(
		http.get("/_allauth/browser/v1/auth/session", () =>
			HttpResponse.json({ data }, { status: 401 }),
		),
	);
	const google = setup();

	await waitFor(() =>
		expect(google.current.failure).toBe(
			"Já existe uma conta com o e-mail do seu Google. Entre com sua senha.",
		),
	);
});
