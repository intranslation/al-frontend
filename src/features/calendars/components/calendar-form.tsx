import type { CalendarDetails } from "#/core/api/generated/models";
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
	calendar?: CalendarDetails;
	onClose: () => void;
}) {
	const form = useCalendarForm({ calendar, onSuccess: onClose });
	const { values, errors, setValue, submit, isPending, failure } = form;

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
				checked={form.isOpenOn("weekends")}
				onChange={(checked) => form.setOpenOn("weekends", checked)}
			/>
			<Checkbox
				label="Abre nos feriados nacionais"
				checked={form.isOpenOn("holidays")}
				onChange={(checked) => form.setOpenOn("holidays", checked)}
			/>
			<ClosedDaysField
				calendar={values}
				onChange={(days) => setValue("closed_dates", days)}
				error={errors.closed_dates}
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
