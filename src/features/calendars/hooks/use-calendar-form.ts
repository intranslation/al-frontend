import { useMutation } from "@tanstack/react-query";
import { useRef } from "react";
import { useReloadCalendars } from "#/core/api/custom/calendars/api";
import { calendarsCreate, calendarsPartialUpdate } from "#/core/api/generated";
import type {
	CalendarDetails,
	CalendarDetailsBlockedDaysItem,
} from "#/core/api/generated/models";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { hasOpenDay, isWorkingDay } from "#/features/calendars/open-days";

export type CalendarValues = Pick<
	CalendarDetails,
	"name" | "start_date" | "end_date" | "blocked_days" | "closed_dates"
>;

const maxNameLength = 100;

const newCalendar: CalendarValues = {
	name: "",
	start_date: "",
	end_date: "",
	blocked_days: [],
	closed_dates: [],
};

function validate(values: CalendarValues) {
	const errors: FormErrors<CalendarValues> = {};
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
		errors.closed_dates = "Deixe pelo menos um dia aberto";
	}
	return errors;
}

/** Edits `calendar`, or creates a new one when there is none. */
export function useCalendarForm({
	calendar,
	onSuccess,
}: {
	calendar?: CalendarDetails;
	onSuccess: () => void;
}) {
	const id = useRef(calendar?.id);
	const save = useMutation({
		mutationFn: async (values: CalendarValues) => {
			// Creating only takes the name and the period, so the rest goes in an
			// update. If that fails, trying again must not create a second calendar.
			if (id.current === undefined) {
				const { name, start_date, end_date } = values;
				const created = await calendarsCreate({ name, start_date, end_date });
				id.current = created.id;
			}
			return calendarsPartialUpdate(String(id.current), values);
		},
		onSuccess: useReloadCalendars(),
	});

	const form = useForm<CalendarValues>({
		initialValues: calendar
			? {
					name: calendar.name,
					start_date: calendar.start_date,
					end_date: calendar.end_date,
					blocked_days: calendar.blocked_days,
					closed_dates: calendar.closed_dates,
				}
			: newCalendar,
		validate,
		onSubmit: (values) =>
			save.mutate(
				{
					...values,
					name: values.name.trim(),
					// Drops days that are closed anyway, such as those left out of the
					// period after it changed.
					closed_dates: values.closed_dates
						.filter((day) => isWorkingDay(values, day))
						.sort(),
				},
				{ onSuccess },
			),
	});

	return {
		...form,
		isOpenOn: (days: CalendarDetailsBlockedDaysItem) =>
			!form.values.blocked_days.includes(days),
		setOpenOn: (days: CalendarDetailsBlockedDaysItem, isOpen: boolean) => {
			const others = form.values.blocked_days.filter((item) => item !== days);
			form.setValue("blocked_days", isOpen ? others : [...others, days]);
		},
		isPending: save.isPending,
		failure: save.isError
			? "Não foi possível salvar o calendário. Tente novamente."
			: null,
	};
}
