import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { AppHeader } from "#/core/components/app-header";
import { useSession } from "#/core/hooks/use-session";

/** The header and one narrow column, which looks the same on phones and desktop. */
export function AppLayout({
	children,
	mobileStart,
}: {
	children: ReactNode;
	/** On phones, takes the place of the menu and the logo in the header. */
	mobileStart?: ReactNode;
}) {
	// New users finish their account before anything else.
	if (useSession().user?.is_new) return <Navigate to="/welcome" replace />;

	return (
		<div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-2 pb-8 sm:px-0">
			<AppHeader mobileStart={mobileStart} />
			<main className="flex flex-1 flex-col">{children}</main>
		</div>
	);
}
