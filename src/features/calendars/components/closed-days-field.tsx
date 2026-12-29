import { Text } from "@mantine/core";
import type { CalendarInput } from "#/core/api/custom/calendars/types";
import { DatePicker } from "#/core/components/date-picker";
import { isWorkingDay } from "#/features/calendars/open-days";

export function ClosedDaysField({
	calendar,
	onChange,
	error,
}: {
	calendar: CalendarInput;
	onChange: (days: string[]) => void;
	error?: string;
}) {
	const { start_date, end_date, closed_days } = calendar;
	const hasPeriod = start_date && end_date && start_date <= end_date;

	return (
		<fieldset>
			<Text component="legend" fw={500}>
				Dias fechados
			</Text>
			<Text c="gray.7" mb="xs">
				{hasPeriod
					? "Toque nos dias em que não vai abrir, como feriados."
					: "Escolha o primeiro e o último dia para marcar os dias fechados."}
			</Text>
			{hasPeriod && (
				<div className="flex justify-center">
					<DatePicker
						// Goes back to the first month when the period changes.
						key={start_date}
						value={closed_days}
						onChange={onChange}
						minDate={start_date}
						maxDate={end_date}
						isDayDisabled={(day) => !isWorkingDay(calendar, day)}
						selectedColor="red"
						size="md"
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
