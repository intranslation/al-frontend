import { Textarea } from "@mantine/core";

export function TextArea({
	label,
	value,
	onChange,
	error,
}: {
	label: string;
	value: string;
	onChange: (value: string) => void;
	error?: string;
}) {
	return (
		<Textarea
			label={label}
			value={value}
			onChange={(event) => onChange(event.currentTarget.value)}
			error={error}
			rows={2}
		/>
	);
}
