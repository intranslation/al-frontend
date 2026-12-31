import type { ReactNode } from "react";

const colors = {
	white: "bg-white",
	transparent: "bg-transparent",
	green: "bg-(--mantine-primary-color-filled) text-white",
};

/** Card that groups related content. */
export function Panel({
	children,
	color = "white",
}: {
	children: ReactNode;
	color?: keyof typeof colors;
}) {
	return (
		<div className={`rounded-3xl p-2 sm:p-4 ${colors[color]}`}>{children}</div>
	);
}
