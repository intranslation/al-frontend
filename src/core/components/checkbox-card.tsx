import { Checkbox, Input, Text } from "@mantine/core";
import { useId } from "react";

/** A checkbox that stands out, for something the user should stop and read. */
export function CheckboxCard({
	title,
	description,
	checked,
	onChange,
	error,
}: {
	title: string;
	description: string;
	checked: boolean;
	onChange: (checked: boolean) => void;
	error?: string;
}) {
	const id = useId();

	return (
		<div className="flex flex-col gap-1">
			<Checkbox.Card
				checked={checked}
				onChange={onChange}
				aria-labelledby={`${id}-title`}
				aria-describedby={`${id}-description ${id}-error`}
				className={`flex items-start gap-3 p-4 transition-colors ${
					checked
						? "border-(--mantine-primary-color-filled) bg-(--mantine-color-forest-0)"
						: error && "border-(--mantine-color-error)"
				}`}
			>
				<Checkbox.Indicator radius="xl" size="md" />
				<span className="flex flex-col gap-1">
					<Text component="span" fw={600} id={`${id}-title`}>
						{title}
					</Text>
					<Text component="span" fz={13} c="gray.7" id={`${id}-description`}>
						{description}
					</Text>
				</span>
			</Checkbox.Card>
			<Input.Error id={`${id}-error`}>{error}</Input.Error>
		</div>
	);
}
