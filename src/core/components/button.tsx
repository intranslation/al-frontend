import { Button as MantineButton } from "@mantine/core";
import type { ReactNode } from "react";

export function Button({
	children,
	onClick,
	type = "button",
	variant = "primary",
	icon,
	label,
	fullWidth,
	loading,
}: {
	children: ReactNode;
	onClick?: () => void;
	type?: "button" | "submit";
	variant?: "primary" | "secondary" | "danger";
	icon?: ReactNode;
	/** For screen readers, when the text alone isn't clear, as in a list. */
	label?: string;
	fullWidth?: boolean;
	loading?: boolean;
}) {
	return (
		<MantineButton
			type={type}
			onClick={onClick}
			variant={variant === "secondary" ? "default" : "filled"}
			color={variant === "danger" ? "red" : undefined}
			aria-label={label}
			leftSection={icon}
			fullWidth={fullWidth}
			loading={loading}
		>
			{children}
		</MantineButton>
	);
}
