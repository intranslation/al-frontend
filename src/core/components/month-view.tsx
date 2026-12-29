import { Calendar } from "@mantine/dates";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import type { CSSProperties } from "react";
import { calendarText } from "#/core/components/calendar-text";

const accent = "var(--mantine-color-clay-filled)";

const highlights = {
	strong: {
		background: "var(--mantine-primary-color-filled)",
		color: "var(--mantine-color-white)",
	},
	plain: {
		background: "var(--mantine-color-gray-1)",
		color: "var(--mantine-color-black)",
	},
	striped: {
		background:
			"repeating-linear-gradient(-45deg, var(--mantine-color-gray-2) 0 2px, var(--mantine-color-white) 2px 6px)",
		color: "var(--mantine-color-gray-6)",
	},
} satisfies Record<string, CSSProperties>;

type Highlight = keyof typeof highlights;

const today = { background: accent, color: "var(--mantine-color-white)" };
// Keeps the highlight of the day visible.
const todayRing = { boxShadow: `0 0 0 2px white, 0 0 0 4px ${accent}` };

function dayStyle(highlight: Highlight, isToday: boolean): CSSProperties {
	if (!isToday) return highlights[highlight];
	return highlight === "plain"
		? today
		: { ...highlights[highlight], ...todayRing };
}

const weekdayLetters = ["D", "S", "T", "Q", "Q", "S", "S"];

/** Shows a month without letting the user pick days. Days are "YYYY-MM-DD". */
export function MonthView({
	initialDay,
	getDay,
	legend,
}: {
	/** The view opens on the month of this day. */
	initialDay: string;
	/** How a day looks, and what it means for screen readers. */
	getDay: (day: string) => { highlight: Highlight; label: string };
	legend: { highlight: Highlight; label: string }[];
}) {
	const swatches = [
		...legend.map(({ highlight, label }) => ({
			label,
			style: highlights[highlight],
		})),
		{ label: "Hoje", style: today },
	];

	return (
		<div className="flex flex-col items-center gap-4">
			<Calendar
				static
				defaultDate={initialDay}
				maxLevel="month"
				getDayProps={(day) => {
					const { highlight, label } = getDay(day);
					const isToday = dayjs().isSame(day, "day");
					return {
						role: "img",
						"aria-label": `${dayjs(day).locale("pt-br").format("D MMMM YYYY")}, ${label}${isToday ? ", hoje" : ""}`,
						style: {
							...dayStyle(highlight, isToday),
							width: 42,
							height: 42,
							borderRadius: "50%",
							fontWeight: 500,
						},
					};
				}}
				classNames={{ monthCell: "p-[3px]" }}
				weekdayFormat={(day) => weekdayLetters[dayjs(day).day()] ?? ""}
				hideOutsideDates
				size="lg"
				styles={calendarText}
				locale="pt-br"
				firstDayOfWeek={0}
				ariaLabels={{
					previousMonth: "Mês anterior",
					nextMonth: "Próximo mês",
				}}
			/>
			<ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
				{swatches.map(({ label, style }) => (
					<li key={label} className="flex items-center gap-1.5">
						<span
							aria-hidden="true"
							className="size-4 rounded-full"
							style={style}
						/>
						{label}
					</li>
				))}
			</ul>
		</div>
	);
}
