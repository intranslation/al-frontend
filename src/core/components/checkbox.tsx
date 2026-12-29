import { Checkbox as MantineCheckbox } from "@mantine/core";

export function Checkbox({
	label,
	checked,
	onChange,
	error,
}: {
	label: string;
	checked: boolean;
	onChange: (checked: boolean) => void;
	error?: string;
}) {
	return (
		<MantineCheckbox
			label={label}
			checked={checked}
			onChange={(event) => onChange(event.currentTarget.checked)}
			error={error}
		/>
	);
}
