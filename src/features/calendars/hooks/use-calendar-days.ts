import dayjs from "dayjs";
import type { CalendarDetails } from "#/core/api/generated/models";
import { isOpenDay } from "#/features/calendars/open-days";

export type DayStatus = "booked" | "available" | "closed";

/** Says what happens on each day of a calendar. */
export function useCalendarDays(calendar: CalendarDetails) {
	const { start_date, end_date, booked_dates } = calendar;
	const today = dayjs().format("YYYY-MM-DD");
	const isOver = today > end_date;

	return {
		/** Today, or the closest day the calendar covers. */
		initialDay: today < start_date ? start_date : isOver ? end_date : today,
		statusOf: (day: string): DayStatus => {
			// Comes first: a booking stays visible after the owner closes its day.
			if (booked_dates?.includes(day)) return "booked";
			return isOpenDay(calendar, day) ? "available" : "closed";
		},
	};
}
