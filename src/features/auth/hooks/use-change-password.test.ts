import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { beforeEach, expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { useSession } from "#/core/hooks/use-session";
import { TestProviders } from "#/core/testing/providers";
import { useChangePassword } from "#/features/auth/hooks/use-change-password";

const url = "/api/auth/change-password/";
const valid = {
	current: "folhinha123",
	password: "girassol456",
	confirmation: "girassol456",
};
const sent = vi.fn();
const onChanged = vi.fn();

beforeEach(() => {
	sent.mockReset();
	onChanged.mockReset();
	server.use(
		http.post(url, async ({ request }) => {
			sent(await request.json());
			return HttpResponse.json({}, { status: 201 });
		}),
	);
});

async function setup(changes: Partial<typeof valid> = {}, hasPassword = true) {
	server.use(
		http.get("/_allauth/browser/v1/auth/session", () =>
			HttpResponse.json({
				data: {
					user: {
						display: "Ana Souza",
						email: "ana@example.com",
						has_usable_password: hasPassword,
					},
				},
			}),
		),
	);
	const { result } = renderHook(
		() => ({
			...useChangePassword({ hasPassword, onChanged }),
			user: useSession().user,
		}),
		{ wrapper: TestProviders },
	);
	await waitFor(() => expect(result.current.user).toBeDefined());
	const values = { ...valid, ...changes };
	act(() => {
		result.current.setValue("current", values.current);
		result.current.setValue("password", values.password);
		result.current.setValue("confirmation", values.confirmation);
	});
	act(() => result.current.submit());
	return result;
}

test("changes the password", async () => {
	await setup();

	await waitFor(() => expect(onChanged).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith({
		current_password: "folhinha123",
		new_password: "girassol456",
	});
});

test("creates the first password of who only used Google", async () => {
	const form = await setup({ current: "" }, false);

	await waitFor(() => expect(onChanged).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith({ new_password: "girassol456" });
	await waitFor(() =>
		expect(form.current.user?.has_usable_password).toBe(true),
	);
});

test.each([
	[{ current: "" }, { current: "Informe sua senha atual" }],
	[
		{ password: "1234567", confirmation: "1234567" },
		{ password: "A senha precisa ter pelo menos 8 caracteres" },
	],
	[
		{ password: "souza2026", confirmation: "souza2026" },
		{ password: "A senha é muito parecida com seu nome ou e-mail" },
	],
	[{ confirmation: "outra" }, { confirmation: "As senhas não são iguais" }],
])("doesn't save with %j", async (changes, errors) => {
	const form = await setup(changes);

	expect(form.current.errors).toEqual(errors);
	expect(sent).not.toHaveBeenCalled();
});

const failure = "Não foi possível salvar a senha. Tente novamente.";

test.each([
	[400, "current_password", { current: "Senha atual incorreta" }, null],
	[
		400,
		"new_password",
		{ password: "Escolha uma senha mais difícil de adivinhar" },
		null,
	],
	[400, "other", {}, failure],
	[500, "new_password", {}, failure],
])("explains a %i about %s", async (status, field, errors, message) => {
	server.use(
		http.post(url, () =>
			HttpResponse.json({ [field]: ["In English"] }, { status }),
		),
	);
	const form = await setup();

	await waitFor(() => {
		expect(form.current.errors).toEqual(errors);
		expect(form.current.failure).toBe(message);
		expect(form.current.isPending).toBe(false);
	});
	expect(onChanged).not.toHaveBeenCalled();
});

test("says which password rules are met", async () => {
	const form = await setup({ password: "souza" });

	expect(form.current.passwordRules.map(({ isMet }) => isMet)).toEqual([
		false,
		true,
		false,
	]);
});
