import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { TestProviders } from "#/core/testing/providers";
import { useVerifyEmail } from "#/features/auth/hooks/use-verify-email";

const url = "/_allauth/browser/v1/auth/email/verify";

function setup(status: number) {
	const sent = vi.fn();
	server.use(
		http.post(url, async ({ request }) => {
			sent(await request.json());
			return HttpResponse.json({ status }, { status });
		}),
	);
	const { result } = renderHook(() => useVerifyEmail("MQ:1abc:xyz"), {
		wrapper: TestProviders,
	});
	return { verify: result, sent };
}

test("waits for the user, because some e-mail apps open the links", () => {
	const { verify, sent } = setup(401);

	expect(verify.current.isConfirmed).toBe(false);
	expect(sent).not.toHaveBeenCalled();
});

test.each([200, 401])("a %i answer means it is confirmed", async (status) => {
	const { verify, sent } = setup(status);
	act(() => verify.current.confirm());

	await waitFor(() => expect(verify.current.isConfirmed).toBe(true));
	expect(sent).toHaveBeenCalledExactlyOnceWith({ key: "MQ:1abc:xyz" });
	expect(verify.current.isInvalid).toBe(false);
	expect(verify.current.failure).toBeNull();
});

test("tells an invalid link apart from other failures", async () => {
	const invalid = setup(400).verify;
	act(() => invalid.current.confirm());
	await waitFor(() => expect(invalid.current.isInvalid).toBe(true));
	expect(invalid.current.failure).toBeNull();

	const broken = setup(500).verify;
	act(() => broken.current.confirm());
	await waitFor(() =>
		expect(broken.current.failure).toBe(
			"Não foi possível confirmar seu e-mail. Tente novamente.",
		),
	);
	expect(broken.current.isInvalid).toBe(false);
	expect(broken.current.isConfirmed).toBe(false);
});
