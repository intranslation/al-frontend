import dayjs from "dayjs";
import { useOwnedCalendarsBookedDaysList } from "#/core/api/custom/calendars/api";
import type { OwnedCalendar } from "#/core/api/custom/calendars/types";
import { isOpenDay } from "#/features/calendars/open-days";

export type DayStatus = "booked" | "available" | "closed";

/** Says what happens on each day of a calendar. */
export function useCalendarDays(calendar: OwnedCalendar) {
	const bookedDays = useOwnedCalendarsBookedDaysList(calendar.id);
	const { start_date, end_date } = calendar;
	const today = dayjs().format("YYYY-MM-DD");
	const isOver = today > end_date;

	return {
		isPending: bookedDays.isPending,
		isError: bookedDays.isError,
		refetch: bookedDays.refetch,
		/** Today, or the closest day the calendar covers. */
		initialDay: today < start_date ? start_date : isOver ? end_date : today,
		statusOf: (day: string): DayStatus => {
			// Comes first: a booking stays visible after the owner closes its day.
			if (bookedDays.data?.includes(day)) return "booked";
			return isOpenDay(calendar, day) ? "available" : "closed";
		},
	};
}
