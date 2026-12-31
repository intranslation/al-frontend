import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import type { CSSProperties } from "react";
import { renderDay } from "#/core/components/day-content";

const accent = "var(--mantine-color-clay-filled)";
const white = "var(--mantine-color-white)";

/** How a day can look. Every calendar uses these, so they mean the same. */
const dayLooks = {
	strong: {
		background: "var(--mantine-color-sage-5)",
		color: "var(--mantine-color-forest-9)",
	},
	dark: { background: "var(--mantine-color-gray-9)", color: white },
	plain: {
		// `calendarColors` changes this color and the stripes on phones.
		background: "var(--day-plain, var(--mantine-color-gray-1))",
		color: "var(--mantine-color-black)",
	},
	striped: {
		background:
			"repeating-linear-gradient(-45deg, var(--day-stripe, var(--mantine-color-gray-2)) 0 2px, transparent 2px 6px)",
		color: "var(--mantine-color-gray-6)",
	},
	faded: { background: "transparent", color: "var(--mantine-color-gray-5)" },
} satisfies Record<string, CSSProperties>;

/**
 * Free days are gray on a white card. On phones the calendar sits on the gray
 * page instead, so they turn white.
 */
export const calendarColors =
	"[--day-plain:var(--mantine-color-white)] [--day-stripe:var(--mantine-color-gray-3)] sm:[--day-plain:var(--mantine-color-gray-1)] sm:[--day-stripe:var(--mantine-color-gray-2)]";

export type DayLook = keyof typeof dayLooks;

const todayLook = { background: accent, color: white };

export function dayStyle(day: string, look: DayLook): CSSProperties {
	const isToday = dayjs().isSame(day, "day");
	return {
		...dayLooks[look],
		...(isToday && look === "plain" && todayLook),
		// A ring instead, so the look of the day stays visible.
		...(isToday &&
			look !== "plain" && {
				boxShadow: `0 0 0 2px ${white}, 0 0 0 4px ${accent}`,
			}),
		// Fills its column, and stays round at any width.
		width: "100%",
		height: "auto",
		minHeight: 0,
		aspectRatio: 1,
		borderRadius: "50%",
		fontWeight: 500,
		// Mantine fades disabled days, but the look already tells them apart.
		opacity: 1,
	};
}

type Sides = { left: boolean; right: boolean };

/** Which neighbors a day connects to. A bar never leaves its week or month. */
export function connectedSides(
	day: string,
	isConnected: (day: string) => boolean,
): Sides {
	const date = dayjs(day);
	const connectsTo = (neighbor: dayjs.Dayjs) =>
		neighbor.isSame(date, "month") &&
		isConnected(neighbor.format("YYYY-MM-DD"));
	if (!isConnected(day)) return { left: false, right: false };
	return {
		left: date.day() !== 0 && connectsTo(date.subtract(1, "day")),
		right: date.day() !== 6 && connectsTo(date.add(1, "day")),
	};
}

/** Like `dayStyle`, but strong days in a row become one bar. */
export function connectedDayStyle(
	day: string,
	{ left, right }: Sides,
): CSSProperties {
	const style = dayStyle(day, "strong");
	if (!left && !right) return style;
	const { background } = dayLooks.strong;
	const l = left ? "0" : "50%";
	const r = right ? "0" : "50%";
	return {
		...style,
		borderRadius: `${l} ${r} ${r} ${l}`,
		// Covers the space between the days.
		boxShadow: [
			left && `-3px 0 0 ${background}`,
			right && `3px 0 0 ${background}`,
		]
			.filter(Boolean)
			.join(", "),
		// The ring of today goes inside the bar, so it doesn't cut it.
		...(dayjs().isSame(day, "day") && {
			background: `radial-gradient(circle closest-side, transparent calc(100% - 3px), ${accent} calc(100% - 2px) 100%, transparent) ${background}`,
		}),
	};
}

const fontSize = "1rem"; // 16px
const weekdayLetters = ["D", "S", "T", "Q", "Q", "S", "S"];

/** Props for every Mantine calendar. */
export const calendarProps = {
	classNames: { monthCell: "p-[2.5px]" },
	styles: {
		day: { fontSize },
		weekday: { fontSize, color: "var(--mantine-color-black)" },
		calendarHeaderLevel: { fontSize },
	},
	weekdayFormat: (day: string) => weekdayLetters[dayjs(day).day()] ?? "",
	renderDay,
	hideOutsideDates: true,
	locale: "pt-br",
	firstDayOfWeek: 0,
	fullWidth: true,
} as const;

/** Added to the props above when `MonthHeader` replaces Mantine's header. */
export const withoutHeader = {
	styles: { ...calendarProps.styles, calendarHeader: { display: "none" } },
} as const;
