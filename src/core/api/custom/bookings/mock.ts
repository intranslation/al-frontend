import dayjs from "dayjs";
import { HttpResponse, http } from "msw/http";
import type { BookedDays } from "#/core/api/custom/bookings/types";

// Relative to today, so there are always booked days in view.
const bookedDays: BookedDays = [2, 3, 8, 12, 13, 20].map((days) =>
	dayjs().add(days, "day").format("YYYY-MM-DD"),
);

export const bookingHandlers = [
	http.get("/api/bookings/booked-days/", () => HttpResponse.json(bookedDays)),
];
