import { DatePicker as MantineDatePicker } from "@mantine/dates";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { calendarText } from "#/core/components/calendar-text";

// A diagonal line from corner to corner, over a grey background.
const markedDayStyle = {
	background:
		"linear-gradient(to top right, transparent calc(50% - 1px), var(--mantine-color-gray-6) calc(50% - 1px) calc(50% + 1px), transparent calc(50% + 1px)), var(--mantine-color-gray-2)",
	color: "var(--mantine-color-gray-6)",
	// Mantine fades disabled days, which would fade the line too.
	opacity: 1,
};

/** Lets the user pick several days. Days are "YYYY-MM-DD". */
export function DatePicker({
	value,
	onChange,
	minDate,
	maxDate,
	markedDays = [],
	markedLabel,
	isDayDisabled,
	selectedColor,
	size = "lg",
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
	/** For when picking a day means something other than choosing it. */
	selectedColor?: "red";
	size?: "md" | "lg";
}) {
	return (
		<MantineDatePicker
			type="multiple"
			value={value}
			onChange={onChange}
			minDate={minDate}
			maxDate={maxDate}
			excludeDate={isDayDisabled}
			getDayProps={(day) => {
				if (markedDays.includes(day)) {
					return {
						disabled: true,
						"aria-label": `${dayjs(day).locale("pt-br").format("D MMMM YYYY")}, ${markedLabel}`,
						style: markedDayStyle,
					};
				}
				if (selectedColor && value.includes(day)) {
					return {
						style: {
							backgroundColor: `var(--mantine-color-${selectedColor}-filled)`,
							color: "var(--mantine-color-white)",
						},
					};
				}
				return {};
			}}
			size={size}
			styles={calendarText}
			locale="pt-br"
			firstDayOfWeek={0}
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
