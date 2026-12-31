import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { useSession } from "#/core/hooks/use-session";
import { TestProviders } from "#/core/testing/providers";
import { useWelcome } from "#/features/auth/hooks/use-welcome";

const saved = vi.fn();

beforeEach(() => {
	saved.mockReset();
	server.use(
		http.patch("/api/auth/me/", async ({ request }) => {
			saved(await request.json());
			return HttpResponse.json({});
		}),
	);
});

const filled = {
	cpf: "529.982.247-25",
	phone: "(11) 91234-5678",
	dataConsent: true,
};

afterEach(() => vi.unstubAllEnvs());

/** Fills in the last step and submits it. */
async function setup(changes: Partial<typeof filled> = {}) {
	const user = { display: "Nina", is_owner: false, is_new: true };
	server.use(
		http.get("/_allauth/browser/v1/auth/session", () =>
			HttpResponse.json({ data: { user } }),
		),
	);
	const { result } = renderHook(
		() => ({ ...useWelcome(), user: useSession().user }),
		{ wrapper: TestProviders },
	);
	await waitFor(() => expect(result.current.user).toBeDefined());
	const values = { ...filled, ...changes };
	act(() => {
		result.current.setValue("cpf", values.cpf);
		result.current.setValue("phone", values.phone);
		result.current.setValue("dataConsent", values.dataConsent);
	});
	act(() => result.current.submit());
	return result;
}

test("saves the data, and the user becomes an owner who is not new", async () => {
	const welcome = await setup();

	await waitFor(() => expect(welcome.current.user?.is_new).toBe(false));
	expect(welcome.current.user?.is_owner).toBe(true);
	expect(saved).toHaveBeenCalledExactlyOnceWith({
		cpf: "52998224725",
		phone: "+5511912345678",
		data_consent: true,
		is_owner: true,
	});
});

test.each([
	[{ cpf: "529.982.247-24" }, { cpf: "Informe um CPF válido" }],
	[{ phone: "(11) 9123" }, { phone: "Informe um telefone com DDD" }],
	[
		{ dataConsent: false },
		{ dataConsent: "É preciso concordar para continuar" },
	],
])("doesn't save with %j", async (changes, errors) => {
	const welcome = await setup(changes);

	expect(welcome.current.errors).toEqual(errors);
	expect(saved).not.toHaveBeenCalled();
});

const failure = "Não foi possível salvar. Tente novamente.";

test.each([
	[400, { cpf: ["In use"] }, { cpf: "Confira o número do CPF" }, null],
	[400, { phone: ["No"] }, { phone: "Confira o número do telefone" }, null],
	[400, { email: ["No"] }, {}, failure],
	[500, {}, {}, failure],
])("explains a %i with %j, and the user stays new", async (status, body, errors, message) => {
	server.use(
		http.patch("/api/auth/me/", () => HttpResponse.json(body, { status })),
	);
	const welcome = await setup();

	await waitFor(() => {
		expect(welcome.current.errors).toEqual(errors);
		expect(welcome.current.failure).toBe(message);
	});
	expect(welcome.current.user?.is_new).toBe(true);
});

test.each([
	["development", true],
	["production", false],
])("in %s, starting with valid made-up data is %s", (mode, isFilled) => {
	vi.stubEnv("MODE", mode);
	const { result } = renderHook(useWelcome, { wrapper: TestProviders });

	expect(result.current.values.dataConsent).toBe(false);
	expect(result.current.values.cpf !== "").toBe(isFilled);
	act(() => result.current.submit());
	expect(result.current.errors.cpf === undefined).toBe(isFilled);
	expect(result.current.errors.phone === undefined).toBe(isFilled);
});
