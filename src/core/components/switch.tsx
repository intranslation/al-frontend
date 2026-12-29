import { Switch as MantineSwitch } from "@mantine/core";

/** Turns something on or off right away, without a save button. */
export function Switch({
	label,
	checked,
	onChange,
	disabled,
}: {
	/** For screen readers. */
	label: string;
	checked: boolean;
	onChange: (checked: boolean) => void;
	disabled?: boolean;
}) {
	return (
		<MantineSwitch
			aria-label={label}
			checked={checked}
			onChange={(event) => onChange(event.currentTarget.checked)}
			disabled={disabled}
		/>
	);
}
