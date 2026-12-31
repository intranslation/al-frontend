import { Text } from "@mantine/core";
import { DatePicker } from "#/core/components/date-picker";
import type { CalendarValues } from "#/features/calendars/hooks/use-calendar-form";
import { isWorkingDay } from "#/features/calendars/open-days";

export function ClosedDaysField({
	calendar,
	onChange,
	error,
}: {
	calendar: CalendarValues;
	onChange: (days: string[]) => void;
	error?: string;
}) {
	const { start_date, end_date, closed_dates } = calendar;
	const hasPeriod = start_date && end_date && start_date <= end_date;

	return (
		<fieldset>
			<Text component="legend" fw={500}>
				Dias fechados
			</Text>
			<Text c="gray.7" mb="xs">
				{hasPeriod
					? "Toque nos dias em que não vai abrir, como férias."
					: "Escolha o primeiro e o último dia para marcar os dias fechados."}
			</Text>
			{hasPeriod && (
				<div className="mx-auto max-w-[301px]">
					<DatePicker
						// Goes back to the first month when the period changes.
						key={start_date}
						value={closed_dates}
						onChange={onChange}
						minDate={start_date}
						maxDate={end_date}
						isDayDisabled={(day) => !isWorkingDay(calendar, day)}
						selectedLook="dark"
					/>
				</div>
			)}
			{error && (
				<Text role="alert" c="red">
					{error}
				</Text>
			)}
		</fieldset>
	);
}
