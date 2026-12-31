import { HttpResponse, http } from "msw/http";
import { authHandlers } from "#/core/api/custom/auth/mock";
import { bookingHandlers } from "#/core/api/custom/bookings/mock";
import { calendarHandlers } from "#/core/api/custom/calendars/mock";

export const handlers = [
	...authHandlers,
	...bookingHandlers,
	...calendarHandlers,
	// Must stay last. Makes a forgotten mock obvious instead of letting the
	// request through to a server that doesn't have the endpoint.
	...["/api/*", "/_allauth/*"].map((path) =>
		http.all(path, ({ request }) => {
			const message = `No mock for ${request.method} ${new URL(request.url).pathname}. Add one in src/core/api/custom/`;
			console.error(message);
			return HttpResponse.json({ detail: message }, { status: 501 });
		}),
	),
];
