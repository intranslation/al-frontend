import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, expect, test } from "vitest";
import { useSaveSession } from "#/core/api/custom/auth/api";
import { server } from "#/core/api/custom/server";
import { usePostAllauthBrowserV1AuthLogin } from "#/core/api/generated/allauth/allauth";
import { useSession } from "#/core/hooks/use-session";
import { TestProviders } from "#/core/testing/providers";

// The fake login lives here.
afterEach(() => localStorage.clear());

const setup = () =>
	renderHook(
		() => ({
			...useSession(),
			login: usePostAllauthBrowserV1AuthLogin({
				mutation: { onSuccess: useSaveSession() },
			}),
		}),
		{ wrapper: TestProviders },
	).result;

test.each([
	[401, true],
	[403, true],
	[410, true],
	[500, false],
])("with a %i answer, being logged out is %s", async (status, isLoggedOut) => {
	server.use(
		http.get(
			"/_allauth/browser/v1/auth/session",
			() => new HttpResponse(null, { status }),
		),
	);
	const session = setup();
	expect(session.current.isLoggedOut).toBe(false);

	await waitFor(() => expect(session.current.isPending).toBe(false));
	expect(session.current.isLoggedOut).toBe(isLoggedOut);
	expect(session.current.isError).toBe(!isLoggedOut);
	expect(session.current.user).toBeUndefined();
});

test("knows the user after login, and forgets them after logout", async () => {
	const session = setup();
	await waitFor(() => expect(session.current.isLoggedOut).toBe(true));

	const data = { email: "ana@example.com", password: "folhinha123" };
	act(() => session.current.login.mutate({ data }));
	await waitFor(() => expect(session.current.user?.is_owner).toBe(true));
	expect(session.current.isLoggedOut).toBe(false);

	act(() => session.current.logout());
	await waitFor(() => expect(session.current.isLoggedOut).toBe(true));
	expect(session.current.user).toBeUndefined();
});
