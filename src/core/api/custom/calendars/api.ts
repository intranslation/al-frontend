import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
	CalendarInput,
	Extra,
	ExtraInput,
	OwnedCalendar,
} from "#/core/api/custom/calendars/types";
import { type ApiError, request } from "#/core/api/custom/request";

// Orval has these calls, but without the open days and the number of bookings.
const calendarsUrl = "/api/calendars/";
// Every key below starts with this one, so a change reloads all of them.
const queryKey = [calendarsUrl];

export function useOwnedCalendarsList() {
	return useQuery({
		queryKey,
		queryFn: ({ signal }) => request<OwnedCalendar[]>(calendarsUrl, { signal }),
	});
}

export function useOwnedCalendarsRetrieve(id: number) {
	return useQuery<OwnedCalendar, ApiError>({
		queryKey: [...queryKey, id],
		queryFn: ({ signal }) =>
			request<OwnedCalendar>(`${calendarsUrl}${id}/`, { signal }),
		// Asking again won't make a missing calendar appear.
		retry: (failures, error) => error.status !== 404 && failures < 3,
	});
}

/** Days with a booking in this calendar, as "YYYY-MM-DD". */
export function useOwnedCalendarsBookedDaysList(id: number) {
	return useQuery({
		queryKey: [...queryKey, id, "booked-days"],
		queryFn: ({ signal }) =>
			request<string[]>(`${calendarsUrl}${id}/booked-days/`, { signal }),
	});
}

export function useExtrasList(calendarId: number) {
	return useQuery({
		queryKey: [...queryKey, calendarId, "extras"],
		queryFn: ({ signal }) =>
			request<Extra[]>(`${calendarsUrl}${calendarId}/extras/`, { signal }),
	});
}

export function useExtrasCreate(calendarId: number) {
	return useCalendarMutation((body: ExtraInput) =>
		request<Extra>(`${calendarsUrl}${calendarId}/extras/`, {
			method: "POST",
			body,
		}),
	);
}

export function useExtrasUpdate(calendarId: number) {
	return useCalendarMutation(({ id, ...body }: Extra) =>
		request<Extra>(`${calendarsUrl}${calendarId}/extras/${id}/`, {
			method: "PUT",
			body,
		}),
	);
}

export function useExtrasDestroy(calendarId: number) {
	return useCalendarMutation((id: number) =>
		request<void>(`${calendarsUrl}${calendarId}/extras/${id}/`, {
			method: "DELETE",
		}),
	);
}

/** Reloads the calendars before the mutation counts as done. */
function useCalendarMutation<Variables, Data>(
	mutationFn: (variables: Variables) => Promise<Data>,
) {
	const queryClient = useQueryClient();
	return useMutation<Data, ApiError, Variables>({
		mutationFn,
		onSuccess: () => queryClient.invalidateQueries({ queryKey }),
	});
}

export function useOwnedCalendarsCreate() {
	return useCalendarMutation((body: CalendarInput) =>
		request<OwnedCalendar>(calendarsUrl, { method: "POST", body }),
	);
}

export function useOwnedCalendarsUpdate() {
	return useCalendarMutation(
		({ id, ...body }: CalendarInput & { id: number }) =>
			request<OwnedCalendar>(`${calendarsUrl}${id}/`, { method: "PUT", body }),
	);
}

export function useOwnedCalendarsDestroy() {
	return useCalendarMutation((id: number) =>
		request<void>(`${calendarsUrl}${id}/`, { method: "DELETE" }),
	);
}
