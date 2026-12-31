import type { Additional } from "#/core/api/generated/models";
import { Button } from "#/core/components/button";
import { ErrorMessage } from "#/core/components/error-message";
import { TextArea } from "#/core/components/text-area";
import { TextField } from "#/core/components/text-field";
import { useExtraForm } from "#/features/calendars/hooks/use-extra-form";
import { formatPrice, parsePrice } from "#/features/calendars/price";

export function ExtraForm({
	calendarId,
	extra,
	onClose,
}: {
	calendarId: string;
	/** Leave it out to add a new one. */
	extra?: Additional;
	onClose: () => void;
}) {
	const { values, errors, setValue, submit, isPending, failure } = useExtraForm(
		{ calendarId, extra, onSuccess: onClose },
	);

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
			<TextField
				label="Preço"
				inputMode="numeric"
				value={values.price === null ? "" : formatPrice(values.price)}
				onChange={(value) => setValue("price", parsePrice(value))}
				error={errors.price}
			/>
			<TextArea
				label="Descrição (opcional)"
				value={values.description}
				onChange={(value) => setValue("description", value)}
				error={errors.description}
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
