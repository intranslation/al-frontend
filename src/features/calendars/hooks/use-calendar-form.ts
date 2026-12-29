import {
	useOwnedCalendarsCreate,
	useOwnedCalendarsUpdate,
} from "#/core/api/custom/calendars/api";
import type {
	CalendarInput,
	OwnedCalendar,
} from "#/core/api/custom/calendars/types";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { hasOpenDay, isWorkingDay } from "#/features/calendars/open-days";

const maxNameLength = 100;

const newCalendar: CalendarInput = {
	name: "",
	start_date: "",
	end_date: "",
	open_on_weekends: true,
	closed_days: [],
};

function validate(values: CalendarInput) {
	const errors: FormErrors<CalendarInput> = {};
	const name = values.name.trim();

	if (!name) errors.name = "Informe o nome do calendário";
	if (name.length > maxNameLength) {
		errors.name = `Use no máximo ${maxNameLength} caracteres`;
	}
	if (!values.start_date) errors.start_date = "Informe o primeiro dia";
	if (!values.end_date) {
		errors.end_date = "Informe o último dia";
	} else if (values.end_date < values.start_date) {
		errors.end_date = "O último dia não pode ser antes do primeiro";
	}
	if (!errors.start_date && !errors.end_date && !hasOpenDay(values)) {
		errors.closed_days = "Deixe pelo menos um dia aberto";
	}
	return errors;
}

/** Edits `calendar`, or creates a new one when there is none. */
export function useCalendarForm({
	calendar,
	onSuccess,
}: {
	calendar?: OwnedCalendar;
	onSuccess: () => void;
}) {
	const create = useOwnedCalendarsCreate();
	const update = useOwnedCalendarsUpdate();

	const form = useForm<CalendarInput>({
		initialValues: calendar
			? {
					name: calendar.name,
					start_date: calendar.start_date,
					end_date: calendar.end_date,
					open_on_weekends: calendar.open_on_weekends,
					closed_days: calendar.closed_days,
				}
			: newCalendar,
		validate,
		onSubmit: (values) => {
			const input = {
				...values,
				name: values.name.trim(),
				// Drops days that are closed anyway, such as those left out of the
				// period after it changed.
				closed_days: values.closed_days
					.filter((day) => isWorkingDay(values, day))
					.sort(),
			};
			if (calendar) update.mutate({ id: calendar.id, ...input }, { onSuccess });
			else create.mutate(input, { onSuccess });
		},
	});

	return {
		...form,
		isPending: create.isPending || update.isPending,
		failure:
			create.isError || update.isError
				? "Não foi possível salvar o calendário. Tente novamente."
				: null,
	};
}
