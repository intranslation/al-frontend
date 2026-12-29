import { useState } from "react";

export type FormErrors<Values> = Partial<Record<keyof Values, string>>;

/** Keeps the values of a form, and submits only when `validate` finds no errors. */
export function useForm<Values extends object>({
	initialValues,
	validate,
	onSubmit,
}: {
	initialValues: Values;
	validate: (values: Values) => FormErrors<Values>;
	onSubmit: (values: Values) => void;
}) {
	const [values, setValues] = useState(initialValues);
	const [errors, setErrors] = useState<FormErrors<Values>>({});

	return {
		values,
		errors,
		setErrors,
		setValue: <Field extends keyof Values>(
			field: Field,
			value: Values[Field],
		) => {
			setValues((current) => ({ ...current, [field]: value }));
			setErrors((current) => ({ ...current, [field]: undefined }));
		},
		submit: () => {
			const found = validate(values);
			setErrors(found);
			if (Object.keys(found).length === 0) onSubmit(values);
		},
	};
}
