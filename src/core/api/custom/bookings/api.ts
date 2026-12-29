import { useQuery } from "@tanstack/react-query";
import type { BookedDays } from "#/core/api/custom/bookings/types";

const bookedDaysUrl = "/api/bookings/booked-days/";

async function bookedDaysList(signal: AbortSignal): Promise<BookedDays> {
	const response = await fetch(bookedDaysUrl, { signal });
	if (!response.ok) {
		throw new Error(`GET ${bookedDaysUrl} failed with ${response.status}`);
	}
	return response.json();
}

export function useBookedDaysList() {
	return useQuery({
		queryKey: [bookedDaysUrl],
		queryFn: ({ signal }) => bookedDaysList(signal),
	});
}
