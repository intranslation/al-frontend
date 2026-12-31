import { ActionIcon, Menu } from "@mantine/core";

/** A round "••" button that opens a list of actions. */
export function ActionMenu({
	label,
	actions,
	color = "gray",
}: {
	/** For screen readers. */
	label: string;
	actions: { label: string; onClick: () => void; danger?: boolean }[];
	/** White is for colored backgrounds. */
	color?: "gray" | "forest" | "white";
}) {
	return (
		<Menu position="bottom-end">
			<Menu.Target>
				<ActionIcon
					aria-label={label}
					variant={color === "white" ? "white" : "light"}
					color={color === "white" ? "forest" : color}
					radius="xl"
					size="lg"
				>
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						className="size-5"
						fill="currentColor"
					>
						<circle cx="8" cy="12" r="2" />
						<circle cx="16" cy="12" r="2" />
					</svg>
				</ActionIcon>
			</Menu.Target>
			<Menu.Dropdown>
				{actions.map(({ label, onClick, danger }) => (
					<Menu.Item
						key={label}
						onClick={onClick}
						color={danger ? "red" : undefined}
					>
						{label}
					</Menu.Item>
				))}
			</Menu.Dropdown>
		</Menu>
	);
}
