import { DatePicker as MantineDatePicker } from "@mantine/dates";
import dayjs from "dayjs";
import {
	calendarProps,
	type DayLook,
	dayStyle,
	withoutHeader,
} from "#/core/components/calendar-look";

/** Lets the user pick several days. Days are "YYYY-MM-DD". */
export function DatePicker({
	value,
	onChange,
	minDate,
	maxDate,
	markedDays = [],
	markedLabel,
	isDayDisabled,
	month,
	onMonthChange,
	selectedLook = "strong",
}: {
	value: string[];
	onChange: (days: string[]) => void;
	minDate: string;
	maxDate?: string;
	/** Days that stand out and can't be picked. */
	markedDays?: string[];
	/** What a marked day means, for screen readers. */
	markedLabel?: string;
	isDayDisabled?: (day: string) => boolean;
	/** With `onMonthChange`, hides the header. Show a `MonthHeader` instead. */
	month?: string;
	onMonthChange?: (month: string) => void;
	/** For when picking a day means something other than choosing it. */
	selectedLook?: "strong" | "dark";
}) {
	function lookOf(day: string): DayLook {
		if (markedDays.includes(day)) return "striped";
		if (value.includes(day)) return selectedLook;
		const isOutside = day < minDate || (maxDate && day > maxDate);
		return isOutside || isDayDisabled?.(day) ? "faded" : "plain";
	}

	return (
		<MantineDatePicker
			type="multiple"
			value={value}
			onChange={onChange}
			minDate={minDate}
			maxDate={maxDate}
			excludeDate={isDayDisabled}
			getDayProps={(day) => ({
				style: dayStyle(day, lookOf(day)),
				...(markedDays.includes(day) && {
					disabled: true,
					"aria-label": `${dayjs(day).locale("pt-br").format("D MMMM YYYY")}, ${markedLabel}`,
				}),
			})}
			{...calendarProps}
			{...(month && withoutHeader)}
			date={month}
			onDateChange={onMonthChange}
			size="lg"
			ariaLabels={{
				previousMonth: "Mês anterior",
				nextMonth: "Próximo mês",
				previousYear: "Ano anterior",
				nextYear: "Próximo ano",
				previousDecade: "Década anterior",
				nextDecade: "Próxima década",
				monthLevelControl: "Escolher mês",
				yearLevelControl: "Escolher ano",
			}}
		/>
	);
}
