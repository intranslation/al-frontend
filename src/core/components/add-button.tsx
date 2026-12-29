import { ActionIcon } from "@mantine/core";

/** A round "+" button in the accent color. */
export function AddButton({
	label,
	onClick,
}: {
	/** For screen readers. */
	label: string;
	onClick: () => void;
}) {
	return (
		<ActionIcon
			aria-label={label}
			onClick={onClick}
			color="clay"
			radius="xl"
			size="xl"
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				className="size-5"
				stroke="currentColor"
				strokeWidth="2.5"
				strokeLinecap="round"
			>
				<path d="M12 5v14M5 12h14" />
			</svg>
		</ActionIcon>
	);
}
