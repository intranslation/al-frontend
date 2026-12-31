import { Calendar } from "@mantine/dates";
import dayjs from "dayjs";
import {
	calendarProps,
	connectedDayStyle,
	connectedSides,
	type DayLook,
	dayStyle,
	withoutHeader,
} from "#/core/components/calendar-look";
import { CalendarPanel } from "#/core/components/calendar-panel";
import { MonthHeader } from "#/core/components/month-header";

/** Shows a month without letting the user pick days. Days are "YYYY-MM-DD". */
export function MonthView({
	month,
	onMonthChange,
	getDay,
}: {
	/** Any day of the month. */
	month: string;
	onMonthChange: (month: string) => void;
	/** How a day looks, and what it means for screen readers. Strong days in a row are connected. */
	getDay: (day: string) => { look: DayLook; label: string };
}) {
	const isStrong = (day: string) => getDay(day).look === "strong";

	return (
		<div className="flex flex-col gap-4">
			<MonthHeader month={month} onChange={onMonthChange} />
			<CalendarPanel>
				<Calendar
					static
					date={month}
					onDateChange={onMonthChange}
					maxLevel="month"
					getDayProps={(day) => {
						const { look, label } = getDay(day);
						const isToday = dayjs().isSame(day, "day");
						return {
							role: "img",
							"aria-label": `${dayjs(day).locale("pt-br").format("D MMMM YYYY")}, ${label}${isToday ? ", hoje" : ""}`,
							style:
								look === "strong"
									? connectedDayStyle(day, connectedSides(day, isStrong))
									: dayStyle(day, look),
						};
					}}
					{...calendarProps}
					{...withoutHeader}
					size="lg"
					ariaLabels={{
						previousMonth: "Mês anterior",
						nextMonth: "Próximo mês",
					}}
				/>
			</CalendarPanel>
		</div>
	);
}
