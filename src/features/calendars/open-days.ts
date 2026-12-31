import dayjs from "dayjs";
import type { CalendarDetails } from "#/core/api/generated/models";
import { isHoliday } from "#/features/calendars/holidays";

type OpenDays = Pick<
	CalendarDetails,
	"start_date" | "end_date" | "blocked_days" | "closed_dates" | "holiday_dates"
>;

/** In the period, and not on a weekend or holiday when those are closed. */
export function isWorkingDay(calendar: OpenDays, day: string) {
	const { start_date, end_date, blocked_days, holiday_dates } = calendar;
	if (day < start_date || day > end_date) return false;
	const isWeekend = dayjs(day).day() % 6 === 0;
	if (isWeekend && blocked_days.includes("weekends")) return false;
	if (!blocked_days.includes("holidays")) return true;
	// The API only knows the holidays of a saved period, not of one being typed.
	return !(holiday_dates ? holiday_dates.includes(day) : isHoliday(day));
}

export function isOpenDay(calendar: OpenDays, day: string) {
	return isWorkingDay(calendar, day) && !calendar.closed_dates.includes(day);
}

export function hasOpenDay(calendar: OpenDays) {
	let day = calendar.start_date;
	while (day <= calendar.end_date) {
		if (isOpenDay(calendar, day)) return true;
		day = dayjs(day).add(1, "day").format("YYYY-MM-DD");
	}
	return false;
}

export function describeOpenDays({
	blocked_days,
	closed_dates,
}: Pick<CalendarDetails, "blocked_days" | "closed_dates">) {
	const days = blocked_days.includes("weekends")
		? "Segunda a sexta"
		: "Todos os dias";
	const count = closed_dates.length;
	const exceptions = [
		...(blocked_days.includes("holidays") ? ["feriados"] : []),
		...(count > 0
			? [`${count} ${count === 1 ? "dia fechado" : "dias fechados"}`]
			: []),
	];
	return exceptions.length > 0
		? `${days}, menos ${exceptions.join(" e ")}`
		: days;
}
