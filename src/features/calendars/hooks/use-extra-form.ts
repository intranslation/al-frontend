import {
	useExtrasCreate,
	useExtrasUpdate,
} from "#/core/api/custom/calendars/api";
import type { Extra } from "#/core/api/custom/calendars/types";
import { type FormErrors, useForm } from "#/core/hooks/use-form";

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
	calendarId: number;
	extra?: Extra;
	onSuccess: () => void;
}) {
	const create = useExtrasCreate(calendarId);
	const update = useExtrasUpdate(calendarId);

	const form = useForm<ExtraValues>({
		initialValues: {
			name: extra?.name ?? "",
			description: extra?.description ?? "",
			price: extra?.price_cents ?? null,
		},
		validate,
		onSubmit: ({ name, description, price }) => {
			if (price === null) return;
			const input = {
				name: name.trim(),
				description: description.trim(),
				price_cents: price,
			};
			if (extra) update.mutate({ ...extra, ...input }, { onSuccess });
			else create.mutate({ ...input, is_enabled: true }, { onSuccess });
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
