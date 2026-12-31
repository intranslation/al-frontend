import { Button as MantineButton } from "@mantine/core";
import type { ReactNode } from "react";

const colors = {
	primary: undefined,
	secondary: undefined,
	danger: "red",
	accent: "clay",
};

export function Button({
	children,
	onClick,
	type = "button",
	variant = "primary",
	size = "sm",
	icon,
	fullWidth,
	loading,
}: {
	children: ReactNode;
	onClick?: () => void;
	type?: "button" | "submit";
	variant?: "primary" | "secondary" | "danger" | "accent";
	size?: "xs" | "sm";
	icon?: ReactNode;
	fullWidth?: boolean;
	loading?: boolean;
}) {
	return (
		<MantineButton
			type={type}
			onClick={onClick}
			variant={variant === "secondary" ? "default" : "filled"}
			color={colors[variant]}
			size={size}
			leftSection={icon}
			fullWidth={fullWidth}
			loading={loading}
		>
			{children}
		</MantineButton>
	);
}
