import dayjs from "dayjs";
import { HttpResponse, http } from "msw/http";
import type { CalendarSummary } from "#/core/api/custom/calendars/types";
import type {
	Additional,
	AdditionalUpdate,
	Calendar,
	CalendarDetails,
	MonthKpis,
} from "#/core/api/generated/models";

type FakeCalendar = CalendarDetails & CalendarSummary;

// Kept in memory: reloading the page brings these back.
let calendars: FakeCalendar[] = [
	{
		id: 1,
		name: "Barbearia do Centro",
		start_date: "2026-12-01",
		end_date: "2027-06-30",
		blocked_days: ["weekends", "holidays"],
		closed_dates: ["2027-02-08", "2027-02-09"],
		upcoming_bookings: 5,
		available_days: 112,
		open_weekends: 0,
		income_this_month: "430.00",
		booked_dates: [
			"2026-12-09",
			"2026-12-10",
			"2026-12-11",
			"2026-12-16",
			"2026-12-17",
			"2026-12-22",
			"2026-12-29",
			"2026-12-30",
			"2027-01-04",
			"2027-01-05",
			"2027-01-13",
			"2027-01-14",
		],
	},
	{
		id: 2,
		name: "Consultas de verão",
		start_date: "2026-12-15",
		end_date: "2027-03-20",
		blocked_days: [],
		closed_dates: ["2026-12-25", "2027-01-01"],
		// A single booking, for six days.
		upcoming_bookings: 1,
		available_days: 78,
		open_weekends: 11,
		income_this_month: "300.00",
		booked_dates: [
			"2026-12-15",
			"2026-12-16",
			"2026-12-17",
			"2026-12-18",
			"2026-12-19",
			"2026-12-20",
		],
	},
];
let nextId = 3;

const additionals = new Map<string, Additional[]>([
	[
		"1",
		[
			{
				id: 1,
				name: "Barba",
				description: "Com toalha quente e hidratação.",
				price: "30.00",
				is_enabled: true,
			},
			{
				id: 2,
				name: "Café",
				description: "",
				price: "0.00",
				is_enabled: false,
			},
		],
	],
]);
let nextAdditionalId = 3;

// Every booked day is paid, and costs the same.
const dayPrice = 50;

function kpisOf({ start_date, end_date, booked_dates = [] }: FakeCalendar) {
	const today = dayjs().format("YYYY-MM-DD");
	const kpis: MonthKpis[] = [];
	let month = dayjs(start_date).startOf("month");
	while (!month.isAfter(end_date)) {
		const key = month.format("YYYY-MM");
		const days = booked_dates.filter((day) => day.startsWith(key));
		const attended = days.filter((day) => day < today).length;
		kpis.push({
			month: key,
			income_realized: (attended * dayPrice).toFixed(2),
			income_to_be_realized: ((days.length - attended) * dayPrice).toFixed(2),
			booked_days: days.length,
			booked_days_growth: null,
		});
		month = month.add(1, "month");
	}
	return kpis;
}

const notFound = () => HttpResponse.json(null, { status: 404 });
const findCalendar = (id: unknown) =>
	calendars.find((calendar) => String(calendar.id) === id);

export const calendarHandlers = [
	http.get("/api/calendars/", () => HttpResponse.json(calendars)),

	http.post("/api/calendars/", async ({ request }) => {
		const { name, start_date, end_date } = (await request.json()) as Calendar;
		const days = dayjs(end_date).diff(start_date, "day") + 1;
		const calendar: FakeCalendar = {
			id: nextId++,
			name,
			start_date,
			end_date,
			blocked_days: [],
			closed_dates: [],
			upcoming_bookings: 0,
			available_days: days,
			open_weekends: Math.floor(days / 7),
			income_this_month: "0.00",
		};
		calendars = [...calendars, calendar];
		return HttpResponse.json(calendar, { status: 201 });
	}),

	http.get("/api/calendars/:id/", ({ params }) => {
		const calendar = findCalendar(params.id);
		return calendar ? HttpResponse.json(calendar) : notFound();
	}),

	http.patch("/api/calendars/:id/", async ({ request, params }) => {
		const current = findCalendar(params.id);
		if (!current) return notFound();
		const changes = (await request.json()) as Partial<CalendarDetails>;
		const updated = { ...current, ...changes };
		calendars = calendars.map((item) => (item === current ? updated : item));
		return HttpResponse.json(updated);
	}),

	http.delete("/api/calendars/:id/", ({ params }) => {
		const current = findCalendar(params.id);
		if (!current) return notFound();
		calendars = calendars.filter((item) => item !== current);
		return new HttpResponse(null, { status: 204 });
	}),

	http.get("/api/calendars/:id/kpis/", ({ params }) => {
		const calendar = findCalendar(params.id);
		return calendar ? HttpResponse.json(kpisOf(calendar)) : notFound();
	}),

	http.get("/api/calendars/:id/additionals/", ({ params }) =>
		HttpResponse.json(additionals.get(String(params.id)) ?? []),
	),

	http.post("/api/calendars/:id/additionals/", async ({ request, params }) => {
		const id = String(params.id);
		const input = (await request.json()) as Additional;
		const additional = { ...input, id: nextAdditionalId++, is_enabled: true };
		additionals.set(id, [...(additionals.get(id) ?? []), additional]);
		return HttpResponse.json(additional, { status: 201 });
	}),

	http.patch(
		"/api/calendars/:id/additionals/:additionalId/",
		async ({ request, params }) => {
			const id = String(params.id);
			const list = additionals.get(id) ?? [];
			const current = list.find(
				(item) => String(item.id) === params.additionalId,
			);
			if (!current) return notFound();
			const changes = (await request.json()) as Partial<AdditionalUpdate>;
			const updated = { ...current, ...changes };
			additionals.set(
				id,
				list.map((item) => (item === current ? updated : item)),
			);
			return HttpResponse.json(updated);
		},
	),

	http.delete("/api/calendars/:id/additionals/:additionalId/", ({ params }) => {
		const id = String(params.id);
		const list = additionals.get(id) ?? [];
		additionals.set(
			id,
			list.filter((item) => String(item.id) !== params.additionalId),
		);
		return new HttpResponse(null, { status: 204 });
	}),
];
