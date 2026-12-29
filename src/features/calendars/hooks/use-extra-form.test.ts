import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test, vi } from "vitest";
import type { Extra } from "#/core/api/custom/calendars/types";
import { server } from "#/core/api/custom/server";
import { TestProviders } from "#/core/testing/providers";
import { useExtraForm } from "#/features/calendars/hooks/use-extra-form";

const disabledExtra = {
	id: 5,
	name: "Barba",
	description: "Com toalha quente",
	price_cents: 3000,
	is_enabled: false,
};

function setup({
	extra,
	status = 200,
}: {
	extra?: Extra;
	status?: number;
} = {}) {
	const sent = vi.fn();
	const onSuccess = vi.fn();
	server.use(
		http.all("/api/calendars/7/extras/*", async ({ request }) => {
			const path = new URL(request.url).pathname;
			sent(request.method, path, await request.json());
			return HttpResponse.json({}, { status });
		}),
	);
	const { result } = renderHook(
		() => useExtraForm({ calendarId: 7, extra, onSuccess }),
		{ wrapper: TestProviders },
	);
	return { form: result, sent, onSuccess };
}

test.each([3500, 0])("adds an enabled extra of %i cents", async (price) => {
	const { form, sent, onSuccess } = setup();

	act(() => {
		form.current.setValue("name", " Barba ");
		form.current.setValue("price", price);
	});
	act(() => form.current.submit());

	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith(
		"POST",
		"/api/calendars/7/extras/",
		{ name: "Barba", description: "", price_cents: price, is_enabled: true },
	);
});

test("edits an extra without enabling it", async () => {
	const { form, sent, onSuccess } = setup({ extra: disabledExtra });

	act(() => form.current.setValue("description", " Com navalha "));
	act(() => form.current.submit());

	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith(
		"PUT",
		"/api/calendars/7/extras/5/",
		{
			name: "Barba",
			description: "Com navalha",
			price_cents: 3000,
			is_enabled: false,
		},
	);
});

test.each([
	["name", " ", "Informe o nome"],
	["name", "a".repeat(101), "Use no máximo 100 caracteres"],
	["description", "a".repeat(201), "Use no máximo 200 caracteres"],
	["price", null, "Informe o preço, ou 0 se for grátis"],
] as const)("rejects %s as %j", (field, value, message) => {
	const { form, sent } = setup({ extra: disabledExtra });

	act(() => form.current.setValue(field, value));
	act(() => form.current.submit());

	expect(form.current.errors).toEqual({ [field]: message });
	expect(sent).not.toHaveBeenCalled();
});

test("explains when saving fails", async () => {
	const { form, onSuccess } = setup({ extra: disabledExtra, status: 500 });

	act(() => form.current.submit());

	await waitFor(() =>
		expect(form.current.failure).toBe(
			"Não foi possível salvar. Tente novamente.",
		),
	);
	expect(onSuccess).not.toHaveBeenCalled();
});
