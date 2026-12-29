import dayjs from "dayjs";
import { HttpResponse, http } from "msw/http";
import type {
	CalendarInput,
	Extra,
	ExtraInput,
	OwnedCalendar,
} from "#/core/api/custom/calendars/types";

// Kept in memory: reloading the page brings these back.
let calendars: OwnedCalendar[] = [
	{
		id: 1,
		name: "Barbearia do Centro",
		start_date: "2027-01-04",
		end_date: "2027-06-30",
		open_on_weekends: false,
		closed_days: ["2027-02-08", "2027-02-09"],
		bookings_count: 12,
	},
	{
		id: 2,
		name: "Consultas de verão",
		start_date: "2026-12-15",
		end_date: "2027-03-20",
		open_on_weekends: true,
		closed_days: ["2026-12-25", "2027-01-01"],
		bookings_count: 1,
	},
];
let nextId = 3;

// As many days as the number of bookings, on every other weekday.
const bookedDays = new Map(
	calendars.map((calendar) => {
		const days: string[] = [];
		let day = dayjs(calendar.start_date);
		for (let open = 0; days.length < calendar.bookings_count; ) {
			if (day.day() % 6 !== 0 && open++ % 2 === 0) {
				days.push(day.format("YYYY-MM-DD"));
			}
			day = day.add(1, "day");
		}
		return [calendar.id, days];
	}),
);

const extras = new Map<number, Extra[]>([
	[
		1,
		[
			{
				id: 1,
				name: "Barba",
				description: "Com toalha quente e hidratação.",
				price_cents: 3000,
				is_enabled: true,
			},
			{
				id: 2,
				name: "Café",
				description: "",
				price_cents: 0,
				is_enabled: false,
			},
		],
	],
]);
let nextExtraId = 3;

const notFound = () => HttpResponse.json(null, { status: 404 });

export const calendarHandlers = [
	http.get("/api/calendars/", () => HttpResponse.json(calendars)),

	http.post("/api/calendars/", async ({ request }) => {
		const input = (await request.json()) as CalendarInput;
		const calendar = { ...input, id: nextId++, bookings_count: 0 };
		calendars = [...calendars, calendar];
		return HttpResponse.json(calendar, { status: 201 });
	}),

	http.get("/api/calendars/:id/", ({ params }) => {
		const calendar = calendars.find(({ id }) => id === Number(params.id));
		return calendar ? HttpResponse.json(calendar) : notFound();
	}),

	http.get("/api/calendars/:id/booked-days/", ({ params }) =>
		HttpResponse.json(bookedDays.get(Number(params.id)) ?? []),
	),

	http.get("/api/calendars/:id/extras/", ({ params }) =>
		HttpResponse.json(extras.get(Number(params.id)) ?? []),
	),

	http.post("/api/calendars/:id/extras/", async ({ request, params }) => {
		const calendarId = Number(params.id);
		const input = (await request.json()) as ExtraInput;
		const extra = { ...input, id: nextExtraId++ };
		extras.set(calendarId, [...(extras.get(calendarId) ?? []), extra]);
		return HttpResponse.json(extra, { status: 201 });
	}),

	http.put(
		"/api/calendars/:id/extras/:extraId/",
		async ({ request, params }) => {
			const calendarId = Number(params.id);
			const input = (await request.json()) as ExtraInput;
			const current = extras.get(calendarId) ?? [];
			const extra = current.find(({ id }) => id === Number(params.extraId));
			if (!extra) return notFound();
			const updated = { ...extra, ...input };
			extras.set(
				calendarId,
				current.map((item) => (item === extra ? updated : item)),
			);
			return HttpResponse.json(updated);
		},
	),

	http.delete("/api/calendars/:id/extras/:extraId/", ({ params }) => {
		const calendarId = Number(params.id);
		const current = extras.get(calendarId) ?? [];
		extras.set(
			calendarId,
			current.filter(({ id }) => id !== Number(params.extraId)),
		);
		return new HttpResponse(null, { status: 204 });
	}),

	http.put("/api/calendars/:id/", async ({ request, params }) => {
		const input = (await request.json()) as CalendarInput;
		const current = calendars.find(({ id }) => id === Number(params.id));
		if (!current) return notFound();
		const updated = { ...current, ...input };
		calendars = calendars.map((item) => (item === current ? updated : item));
		return HttpResponse.json(updated);
	}),

	http.delete("/api/calendars/:id/", ({ params }) => {
		const current = calendars.find(({ id }) => id === Number(params.id));
		if (!current) return notFound();
		calendars = calendars.filter((item) => item !== current);
		return new HttpResponse(null, { status: 204 });
	}),
];
