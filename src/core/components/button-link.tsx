import { Button } from "@mantine/core";
import { Link, type LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Looks like a `Button`, for what goes to another page. */
export function ButtonLink({
	children,
	to,
	variant,
	size = "sm",
}: {
	children: ReactNode;
	to: LinkProps["to"];
	variant: "secondary" | "accent";
	size?: "sm" | "lg";
}) {
	return (
		<Button
			component={Link}
			to={to}
			variant={variant === "secondary" ? "default" : "filled"}
			color={variant === "accent" ? "clay" : undefined}
			size={size}
		>
			{children}
		</Button>
	);
}
