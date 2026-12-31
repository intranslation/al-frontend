import { useReloadCalendars } from "#/core/api/custom/calendars/api";
import {
	useCalendarsAdditionalsCreate,
	useCalendarsAdditionalsPartialUpdate,
} from "#/core/api/generated";
import type { Additional } from "#/core/api/generated/models";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { toApiPrice, toCents } from "#/features/calendars/price";

interface ExtraValues {
	name: string;
	description: string;
	/** In cents. Empty until something is typed. */
	price: number | null;
}

const maxNameLength = 100;
const maxDescriptionLength = 200;

function validate({ name, description, price }: ExtraValues) {
	const errors: FormErrors<ExtraValues> = {};
	if (!name.trim()) errors.name = "Informe o nome";
	if (name.trim().length > maxNameLength) {
		errors.name = `Use no máximo ${maxNameLength} caracteres`;
	}
	if (description.trim().length > maxDescriptionLength) {
		errors.description = `Use no máximo ${maxDescriptionLength} caracteres`;
	}
	if (price === null) errors.price = "Informe o preço, ou 0 se for grátis";
	return errors;
}

/** Edits `extra`, or adds a new one, already enabled, when there is none. */
export function useExtraForm({
	calendarId,
	extra,
	onSuccess,
}: {
	calendarId: string;
	extra?: Additional;
	onSuccess: () => void;
}) {
	const mutation = { onSuccess: useReloadCalendars() };
	const create = useCalendarsAdditionalsCreate({ mutation });
	const update = useCalendarsAdditionalsPartialUpdate({ mutation });

	const form = useForm<ExtraValues>({
		initialValues: {
			name: extra?.name ?? "",
			description: extra?.description ?? "",
			price: extra ? toCents(extra.price) : null,
		},
		validate,
		onSubmit: ({ name, description, price }) => {
			if (price === null) return;
			const data = {
				name: name.trim(),
				description: description.trim(),
				price: toApiPrice(price),
			};
			if (extra) {
				const additionalId = String(extra.id);
				update.mutate({ calendarId, additionalId, data }, { onSuccess });
			} else {
				create.mutate({ calendarId, data }, { onSuccess });
			}
		},
	});

	return {
		...form,
		isPending: create.isPending || update.isPending,
		failure:
			create.isError || update.isError
				? "Não foi possível salvar. Tente novamente."
				: null,
	};
}
