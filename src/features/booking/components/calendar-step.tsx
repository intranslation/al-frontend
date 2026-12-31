import { useState } from "react";
import { Button } from "#/core/components/button";
import { CalendarPanel } from "#/core/components/calendar-panel";
import { DatePicker } from "#/core/components/date-picker";
import { MonthHeader } from "#/core/components/month-header";

export function CalendarStep({
	days,
	bookedDays,
	today,
	onSelect,
	onClear,
	onConfirm,
}: {
	days: string[];
	bookedDays: string[];
	today: string;
	onSelect: (days: string[]) => void;
	onClear: () => void;
	onConfirm: () => void;
}) {
	const [month, setMonth] = useState(today);

	return (
		<div className="flex flex-col gap-4">
			<MonthHeader month={month} onChange={setMonth} minDate={today} />
			<CalendarPanel>
				<DatePicker
					value={days}
					onChange={onSelect}
					minDate={today}
					month={month}
					onMonthChange={setMonth}
					markedDays={bookedDays}
					markedLabel="reservado"
				/>
				{/* Keeps its height, so the calendar doesn't jump when the buttons appear. */}
				<div className="flex min-h-10 justify-center gap-2">
					{days.length > 0 && (
						<>
							<Button variant="secondary" onClick={onClear}>
								Limpar
							</Button>
							<Button onClick={onConfirm}>
								{days.length === 1
									? "Confirmar este dia"
									: `Confirmar ${days.length} dias`}
							</Button>
						</>
					)}
				</div>
			</CalendarPanel>
		</div>
	);
}
