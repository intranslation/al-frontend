import { PasswordInput, TextInput } from "@mantine/core";
import type { HTMLInputAutoCompleteAttribute } from "react";

export function TextField({
	type = "text",
	label,
	value,
	onChange,
	error,
	description,
	autoComplete,
	inputMode,
}: {
	type?: "text" | "email" | "tel" | "password" | "date";
	label: string;
	value: string;
	onChange: (value: string) => void;
	error?: string;
	description?: string;
	autoComplete?: HTMLInputAutoCompleteAttribute;
	/** Which keyboard phones show. */
	inputMode?: "numeric";
}) {
	const props = {
		label,
		value,
		onChange: (event: { currentTarget: { value: string } }) =>
			onChange(event.currentTarget.value),
		error,
		description,
		autoComplete,
		inputMode,
	};

	return type === "password" ? (
		<PasswordInput
			{...props}
			visibilityToggleButtonProps={{ "aria-label": "Mostrar ou ocultar senha" }}
		/>
	) : (
		<TextInput {...props} type={type} />
	);
}
