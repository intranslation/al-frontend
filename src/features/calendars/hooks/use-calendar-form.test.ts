import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import { TestProviders } from "#/core/testing/providers";
import { useCalendarForm } from "#/features/calendars/hooks/use-calendar-form";

const existing = {
	id: 7,
	name: "Barbearia",
	start_date: "2027-01-04",
	end_date: "2027-06-30",
	open_on_weekends: true,
	closed_days: ["2027-03-01"],
	bookings_count: 3,
};

function setup(calendar?: typeof existing) {
	const onSuccess = vi.fn();
	const { result } = renderHook(
		() => useCalendarForm({ calendar, onSuccess }),
		{ wrapper: TestProviders },
	);
	return { form: result, onSuccess };
}

test("creates a calendar, open every day by default", async () => {
	const sent = vi.fn();
	server.use(
		http.post("/api/calendars/", async ({ request }) => {
			sent(await request.json());
			return HttpResponse.json({}, { status: 201 });
		}),
	);
	const { form, onSuccess } = setup();

	act(() => {
		form.current.setValue("name", " Aulas ");
		form.current.setValue("start_date", "2027-02-01");
		form.current.setValue("end_date", "2027-02-01");
	});
	act(() => form.current.submit());

	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith({
		name: "Aulas",
		start_date: "2027-02-01",
		end_date: "2027-02-01",
		open_on_weekends: true,
		closed_days: [],
	});
});

test("updates an existing calendar, keeping only the closed days that matter", async () => {
	const sent = vi.fn();
	server.use(
		http.put("/api/calendars/:id/", async ({ request, params }) => {
			sent(params.id, await request.json());
			return HttpResponse.json({});
		}),
	);
	const { form, onSuccess } = setup(existing);

	act(() => {
		form.current.setValue("open_on_weekends", false);
		form.current.setValue("closed_days", [
			"2027-03-02",
			"2027-03-01",
			// A Saturday, and a day after the end.
			"2027-03-06",
			"2027-07-01",
		]);
	});
	act(() => form.current.submit());

	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith("7", {
		name: "Barbearia",
		start_date: "2027-01-04",
		end_date: "2027-06-30",
		open_on_weekends: false,
		closed_days: ["2027-03-01", "2027-03-02"],
	});
});

test.each([
	["name", " ", "Informe o nome do calendário"],
	["name", "a".repeat(101), "Use no máximo 100 caracteres"],
	["start_date", "", "Informe o primeiro dia"],
	["end_date", "", "Informe o último dia"],
	["end_date", "2027-01-03", "O último dia não pode ser antes do primeiro"],
] as const)("rejects %s as %j", (field, value, message) => {
	const { form, onSuccess } = setup(existing);

	act(() => form.current.setValue(field, value));
	act(() => form.current.submit());

	expect(form.current.errors).toEqual({ [field]: message });
	expect(form.current.isPending).toBe(false);
	expect(onSuccess).not.toHaveBeenCalled();
});

test("needs at least one open day", () => {
	const { form, onSuccess } = setup(existing);

	// Only a weekend.
	act(() => {
		form.current.setValue("start_date", "2027-01-09");
		form.current.setValue("end_date", "2027-01-10");
		form.current.setValue("open_on_weekends", false);
	});
	act(() => form.current.submit());

	expect(form.current.errors).toEqual({
		closed_days: "Deixe pelo menos um dia aberto",
	});
	expect(onSuccess).not.toHaveBeenCalled();
});

test("explains when saving fails", async () => {
	server.use(
		http.put(
			"/api/calendars/:id/",
			() => new HttpResponse(null, { status: 500 }),
		),
	);
	const { form, onSuccess } = setup(existing);

	act(() => form.current.submit());

	await waitFor(() =>
		expect(form.current.failure).toBe(
			"Não foi possível salvar o calendário. Tente novamente.",
		),
	);
	expect(onSuccess).not.toHaveBeenCalled();
});
