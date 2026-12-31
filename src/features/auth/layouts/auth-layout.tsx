import { Title } from "@mantine/core";
import type { ReactNode } from "react";
import { Logo } from "#/core/components/logo";

/** The logo with a card below it, in the middle of the screen. */
export function AuthLayout({ children }: { children: ReactNode }) {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center gap-6 p-2 sm:p-4">
			<Title order={1}>
				<Logo />
			</Title>
			<div className="w-full max-w-md">{children}</div>
		</main>
	);
}
