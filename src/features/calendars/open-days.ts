import dayjs from "dayjs";
import type { CalendarInput } from "#/core/api/custom/calendars/types";

type OpenDays = Omit<CalendarInput, "name">;

/** In the period, and not on a weekend the calendar doesn't open. */
export function isWorkingDay(calendar: OpenDays, day: string) {
	if (day < calendar.start_date || day > calendar.end_date) return false;
	const isWeekend = dayjs(day).day() % 6 === 0;
	return calendar.open_on_weekends || !isWeekend;
}

export function isOpenDay(calendar: OpenDays, day: string) {
	return isWorkingDay(calendar, day) && !calendar.closed_days.includes(day);
}

export function hasOpenDay(calendar: OpenDays) {
	let day = calendar.start_date;
	while (day <= calendar.end_date) {
		if (isOpenDay(calendar, day)) return true;
		day = dayjs(day).add(1, "day").format("YYYY-MM-DD");
	}
	return false;
}

export function describeOpenDays({ open_on_weekends, closed_days }: OpenDays) {
	const days = open_on_weekends ? "Todos os dias" : "Segunda a sexta";
	const count = closed_days.length;
	if (count === 0) return days;
	return `${days}, menos ${count} ${count === 1 ? "dia fechado" : "dias fechados"}`;
}
