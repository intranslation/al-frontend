import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { useProfile } from "#/core/api/custom/auth/api";
import { server } from "#/core/api/custom/server";
import { useSession } from "#/core/hooks/use-session";
import { TestProviders } from "#/core/testing/providers";
import { useProfileForm } from "#/features/auth/hooks/use-profile-form";

const profile = {
	id: 1,
	first_name: "Ana",
	last_name: "Souza",
	email: "ana@example.com",
	phone: "+5511912345678",
	cpf: "52998224725",
	data_consent: true,
	is_owner: true,
	is_new: false,
};
const sent = vi.fn();

beforeEach(() => {
	localStorage.setItem("fake-session", "ana@example.com");
	sent.mockReset();
	server.use(
		// Like the API, doesn't change the e-mail right away.
		http.patch("/api/auth/me/", async ({ request }) => {
			const change = (await request.json()) as object;
			sent(change);
			return HttpResponse.json({
				...profile,
				...change,
				email: profile.email,
			});
		}),
	);
});
// The fake login lives here.
afterEach(() => localStorage.clear());

type Form = ReturnType<typeof useProfileForm>;

function setup(changes: Partial<Form["values"]> = {}) {
	const { result } = renderHook(() => useProfileForm(profile), {
		wrapper: TestProviders,
	});
	act(() => {
		for (const [field, value] of Object.entries(changes)) {
			result.current.setValue(field as keyof Form["values"], value);
		}
	});
	act(() => result.current.submit());
	return result;
}

test("starts with the saved data, written like people do", () => {
	const { result } = renderHook(() => useProfileForm(profile), {
		wrapper: TestProviders,
	});

	expect(result.current.values).toEqual({
		firstName: "Ana",
		lastName: "Souza",
		email: "ana@example.com",
		phone: "(11) 91234-5678",
		cpf: "529.982.247-25",
	});
});

test.each([
	[{ firstName: " Bia " }, { first_name: "Bia" }],
	[{ lastName: "" }, { last_name: "" }],
	[{ phone: "(21) 98765-4321" }, { phone: "+5521987654321" }],
	[{ cpf: "111.444.777-35" }, { cpf: "11144477735" }],
])("with %j, sends only %j", async (changes, expected) => {
	const form = setup(changes);

	await waitFor(() => expect(form.current.isSaved).toBe(true));
	expect(sent).toHaveBeenCalledExactlyOnceWith(expected);
	expect(form.current.unconfirmedEmail).toBeNull();
});

test("keeps the current e-mail until the new one is confirmed", async () => {
	const form = setup({ email: "nova@example.com" });

	await waitFor(() =>
		expect(form.current.unconfirmedEmail).toBe("nova@example.com"),
	);
	expect(sent).toHaveBeenCalledExactlyOnceWith({ email: "nova@example.com" });
	expect(form.current.values.email).toBe("ana@example.com");
});

test("updates the saved profile, and asks for the session again", async () => {
	const sessions = vi.fn();
	server.use(
		http.get("/_allauth/browser/v1/auth/session", () => {
			sessions();
			return HttpResponse.json({ data: { user: { display: "Ana" } } });
		}),
	);
	const { result } = renderHook(
		() => ({
			form: useProfileForm(profile),
			saved: useProfile().data,
			user: useSession().user,
		}),
		{ wrapper: TestProviders },
	);
	await waitFor(() => {
		expect(result.current.saved).toBeDefined();
		expect(result.current.user).toBeDefined();
	});

	act(() => result.current.form.setValue("firstName", "Bia"));
	act(() => result.current.form.submit());

	await waitFor(() => expect(result.current.saved?.first_name).toBe("Bia"));
	await waitFor(() => expect(sessions).toHaveBeenCalledTimes(2));
});

test.each([
	[{ email: "ana" }, { email: "Informe um e-mail válido" }],
	[{ phone: "" }, { phone: "Informe um telefone com DDD" }],
	[{ cpf: "529.982.247-24" }, { cpf: "Informe um CPF válido" }],
])("doesn't save with %j", (changes, errors) => {
	const form = setup(changes);

	expect(form.current.errors).toEqual(errors);
	expect(form.current.isPending).toBe(false);
	expect(sent).not.toHaveBeenCalled();
});

const failure = "Não foi possível salvar. Tente novamente.";

test.each([
	[400, "first_name", { firstName: "Confira o nome" }, null],
	[400, "last_name", { lastName: "Confira o sobrenome" }, null],
	[400, "email", { email: "Confira o e-mail" }, null],
	[400, "phone", { phone: "Confira o número do telefone" }, null],
	[400, "cpf", { cpf: "CPF inválido ou já usado em outra conta" }, null],
	[400, "other", {}, failure],
	[500, "cpf", {}, failure],
])("explains a %i about %s", async (status, field, errors, message) => {
	server.use(
		http.patch("/api/auth/me/", () =>
			HttpResponse.json({ [field]: ["In English"] }, { status }),
		),
	);
	const form = setup({ firstName: "Bia" });

	await waitFor(() => {
		expect(form.current.errors).toEqual(errors);
		expect(form.current.failure).toBe(message);
		expect(form.current.isPending).toBe(false);
	});
	expect(form.current.isSaved).toBe(false);
	expect(form.current.values.firstName).toBe("Bia");
});
