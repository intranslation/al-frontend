import dayjs from "dayjs";

// Month and day of the national holidays that never move.
const fixedHolidays = [
	"01-01",
	"04-21",
	"05-01",
	"09-07",
	"10-12",
	"11-02",
	"11-15",
	"11-20",
	"12-25",
];

/** Easter Sunday, by the anonymous Gregorian algorithm. */
function easter(year: number) {
	const a = year % 19;
	const b = Math.floor(year / 100);
	const c = year % 100;
	const d = Math.floor((b + 8) / 25);
	const e = Math.floor((b - d + 1) / 3);
	const f = (19 * a + b - Math.floor(b / 4) - e + 15) % 30;
	const g = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - f - (c % 4)) % 7;
	const h = Math.floor((a + 11 * f + 22 * g) / 451);
	const n = f + g - 7 * h + 114;
	return dayjs(new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1));
}

/**
 * Whether a "YYYY-MM-DD" day is a national holiday in Brazil. Carnival and
 * Corpus Christi are not: by law, they are optional.
 */
export function isHoliday(day: string) {
	if (fixedHolidays.includes(day.slice(5))) return true;
	const goodFriday = easter(Number(day.slice(0, 4))).subtract(2, "day");
	return goodFriday.format("YYYY-MM-DD") === day;
}
