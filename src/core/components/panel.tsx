import type { ReactNode } from "react";

/** White card that groups related content. */
export function Panel({
	children,
	flat,
}: {
	children: ReactNode;
	/** Rounder and without a shadow. */
	flat?: boolean;
}) {
	return (
		<div
			className={`bg-white p-2 sm:p-6 ${flat ? "rounded-3xl" : "rounded-2xl shadow-lg"}`}
		>
			{children}
		</div>
	);
}
