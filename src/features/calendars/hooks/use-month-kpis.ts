import dayjs from "dayjs";
import { useCalendarsKpisList } from "#/core/api/generated";
import type { CalendarDetails } from "#/core/api/generated/models";
import {
	type DayStatus,
	useCalendarDays,
} from "#/features/calendars/hooks/use-calendar-days";
import { toCents } from "#/features/calendars/price";

/** Counts the bookings and the money of a month. Takes any day of it. */
export function useMonthKpis(calendar: CalendarDetails, month: string) {
	const { statusOf } = useCalendarDays(calendar);
	const kpis = useCalendarsKpisList(String(calendar.id));
	const current = countDays(month, statusOf);
	const previous = countDays(
		dayjs(month).startOf("month").subtract(1, "month").format("YYYY-MM-DD"),
		statusOf,
	);

	const ofMonth = kpis.data?.find((item) =>
		item.month.startsWith(month.slice(0, 7)),
	);
	const earned = toCents(ofMonth?.income_realized ?? "0");
	const upcoming = toCents(ofMonth?.income_to_be_realized ?? "0");
	const total = earned + upcoming;

	return {
		isPending: kpis.isPending,
		isError: kpis.isError,
		refetch: kpis.refetch,
		/** In cents, like the next one. A month without bookings has 0. */
		earned,
		upcoming,
		/** Money already earned out of all the money of the month, in %. */
		earnedShare: total === 0 ? 0 : Math.round((earned / total) * 100),
		bookedDays: current.booked,
		/** Booked days out of the days that could be, in %. Null if there are none. */
		occupancy: current.occupancy,
		/** In percentage points, from the month before. Null if one has no days. */
		occupancyChange:
			current.occupancy === null || previous.occupancy === null
				? null
				: current.occupancy - previous.occupancy,
	};
}

function countDays(month: string, statusOf: (day: string) => DayStatus) {
	const first = dayjs(month).startOf("month");
	let booked = 0;
	let available = 0;
	for (let i = 0; i < first.daysInMonth(); i++) {
		const status = statusOf(first.add(i, "day").format("YYYY-MM-DD"));
		if (status === "booked") booked++;
		if (status === "available") available++;
	}
	const total = booked + available;
	return {
		booked,
		occupancy: total === 0 ? null : Math.round((booked / total) * 100),
	};
}
