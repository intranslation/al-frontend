import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { expect, test, vi } from "vitest";
import { server } from "#/core/api/custom/server";
import type { CalendarDetails } from "#/core/api/generated/models";
import { TestProviders } from "#/core/testing/providers";
import { useCalendarForm } from "#/features/calendars/hooks/use-calendar-form";

const existing: CalendarDetails = {
	id: 7,
	name: "Barbearia",
	start_date: "2027-01-04",
	end_date: "2027-06-30",
	blocked_days: [],
	closed_dates: ["2027-03-01"],
};

function setup(calendar?: CalendarDetails) {
	const onSuccess = vi.fn();
	const { result } = renderHook(
		() => useCalendarForm({ calendar, onSuccess }),
		{ wrapper: TestProviders },
	);
	return { form: result, onSuccess };
}

test("creates a calendar, and then saves its other settings", async () => {
	const sent = vi.fn();
	let updateStatus = 500;
	server.use(
		http.post("/api/calendars/", async ({ request }) => {
			sent("POST", await request.json());
			return HttpResponse.json({ id: 9 }, { status: 201 });
		}),
		http.patch("/api/calendars/9/", async ({ request }) => {
			sent("PATCH", await request.json());
			return HttpResponse.json({}, { status: updateStatus });
		}),
	);
	const { form, onSuccess } = setup();
	const period = { start_date: "2027-02-01", end_date: "2027-02-01" };

	act(() => {
		form.current.setValue("name", " Aulas ");
		form.current.setValue("start_date", period.start_date);
		form.current.setValue("end_date", period.end_date);
	});
	act(() => form.current.setOpenOn("weekends", false));
	act(() => form.current.submit());
	await waitFor(() => expect(form.current.failure).not.toBeNull());

	// The calendar already exists, so trying again only updates it.
	updateStatus = 200;
	act(() => form.current.submit());
	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());

	const settings = {
		name: "Aulas",
		...period,
		blocked_days: ["weekends"],
		closed_dates: [],
	};
	expect(sent.mock.calls).toEqual([
		["POST", { name: "Aulas", ...period }],
		["PATCH", settings],
		["PATCH", settings],
	]);
});

test("updates an existing calendar, keeping only the closed days that matter", async () => {
	const sent = vi.fn();
	server.use(
		http.patch("/api/calendars/:id/", async ({ request, params }) => {
			sent(params.id, await request.json());
			return HttpResponse.json({});
		}),
	);
	const { form, onSuccess } = setup(existing);

	act(() => {
		form.current.setValue("blocked_days", ["weekends", "holidays"]);
		form.current.setValue("closed_dates", [
			"2027-03-02",
			"2027-03-01",
			// A Saturday, a holiday, and a day after the end.
			"2027-03-06",
			"2027-04-21",
			"2027-07-01",
		]);
	});
	act(() => form.current.submit());

	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
	expect(sent).toHaveBeenCalledExactlyOnceWith("7", {
		name: "Barbearia",
		start_date: "2027-01-04",
		end_date: "2027-06-30",
		blocked_days: ["weekends", "holidays"],
		closed_dates: ["2027-03-01", "2027-03-02"],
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

test("opens and closes weekends and holidays", () => {
	const { form } = setup(existing);

	act(() => form.current.setOpenOn("weekends", false));
	act(() => form.current.setOpenOn("holidays", false));
	act(() => form.current.setOpenOn("weekends", true));

	expect(form.current.values.blocked_days).toEqual(["holidays"]);
	expect(form.current.isOpenOn("weekends")).toBe(true);
	expect(form.current.isOpenOn("holidays")).toBe(false);
});

test("needs at least one open day", () => {
	const { form, onSuccess } = setup(existing);

	// Only a weekend.
	act(() => {
		form.current.setValue("start_date", "2027-01-09");
		form.current.setValue("end_date", "2027-01-10");
		form.current.setValue("blocked_days", ["weekends"]);
	});
	act(() => form.current.submit());

	expect(form.current.errors).toEqual({
		closed_dates: "Deixe pelo menos um dia aberto",
	});
	expect(onSuccess).not.toHaveBeenCalled();
});

test("explains when saving fails", async () => {
	server.use(
		http.patch(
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
