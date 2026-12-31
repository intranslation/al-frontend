import { useMutation, useQueryClient } from "@tanstack/react-query";
import { request } from "#/core/api/custom/request";
import type { ApiError } from "#/core/api/fetcher";

const calendarsUrl = "/api/calendars/";

/**
 * Reloads everything about calendars. Orval uses the URL of each request as its
 * key. Use it as `onSuccess`, so a change only counts as done after the reload.
 */
export function useReloadCalendars() {
	const queryClient = useQueryClient();
	return () =>
		queryClient.invalidateQueries({
			predicate: ({ queryKey: [url] }) =>
				typeof url === "string" && url.startsWith(calendarsUrl),
		});
}

// The API can't delete anything yet. These are named like Orval would.
export function useCalendarsDelete() {
	return useMutation<void, ApiError, { calendarId: string }>({
		mutationFn: ({ calendarId }) =>
			request(`${calendarsUrl}${calendarId}/`, { method: "DELETE" }),
		onSuccess: useReloadCalendars(),
	});
}

export function useCalendarsAdditionalsDelete() {
	return useMutation<
		void,
		ApiError,
		{ calendarId: string; additionalId: string }
	>({
		mutationFn: ({ calendarId, additionalId }) =>
			request(`${calendarsUrl}${calendarId}/additionals/${additionalId}/`, {
				method: "DELETE",
			}),
		onSuccess: useReloadCalendars(),
	});
}
