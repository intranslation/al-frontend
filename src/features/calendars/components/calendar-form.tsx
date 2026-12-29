import type { OwnedCalendar } from "#/core/api/custom/calendars/types";
import { Button } from "#/core/components/button";
import { Checkbox } from "#/core/components/checkbox";
import { ErrorMessage } from "#/core/components/error-message";
import { TextField } from "#/core/components/text-field";
import { ClosedDaysField } from "#/features/calendars/components/closed-days-field";
import { useCalendarForm } from "#/features/calendars/hooks/use-calendar-form";

export function CalendarForm({
	calendar,
	onClose,
}: {
	/** Leave it out to add a new calendar. */
	calendar?: OwnedCalendar;
	onClose: () => void;
}) {
	const { values, errors, setValue, submit, isPending, failure } =
		useCalendarForm({ calendar, onSuccess: onClose });

	return (
		<form
			noValidate
			className="flex flex-col gap-4"
			onSubmit={(event) => {
				event.preventDefault();
				submit();
			}}
		>
			{failure && <ErrorMessage>{failure}</ErrorMessage>}
			<TextField
				label="Nome"
				value={values.name}
				onChange={(value) => setValue("name", value)}
				error={errors.name}
			/>
			<div className="grid grid-cols-2 items-start gap-3">
				<TextField
					type="date"
					label="Primeiro dia"
					value={values.start_date}
					onChange={(value) => setValue("start_date", value)}
					error={errors.start_date}
				/>
				<TextField
					type="date"
					label="Último dia"
					value={values.end_date}
					onChange={(value) => setValue("end_date", value)}
					error={errors.end_date}
				/>
			</div>
			<Checkbox
				label="Abre nos fins de semana"
				checked={values.open_on_weekends}
				onChange={(checked) => setValue("open_on_weekends", checked)}
			/>
			<ClosedDaysField
				calendar={values}
				onChange={(days) => setValue("closed_days", days)}
				error={errors.closed_days}
			/>
			<div className="flex justify-end gap-2">
				<Button variant="secondary" onClick={onClose}>
					Cancelar
				</Button>
				<Button type="submit" loading={isPending}>
					Salvar
				</Button>
			</div>
		</form>
	);
}
