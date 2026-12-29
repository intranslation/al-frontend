import { Button } from "#/core/components/button";
import { DatePicker } from "#/core/components/date-picker";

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
	return (
		<div className="flex flex-col items-center gap-4">
			<DatePicker
				value={days}
				onChange={onSelect}
				minDate={today}
				markedDays={bookedDays}
				markedLabel="reservado"
			/>
			{/* Keeps its height, so the calendar doesn't jump when the buttons appear. */}
			<div className="flex min-h-10 gap-2">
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
		</div>
	);
}
