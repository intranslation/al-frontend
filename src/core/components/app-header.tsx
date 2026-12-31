import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "#/core/components/logo";
import { UserMenu } from "#/core/components/user-menu";
import { useSession } from "#/core/hooks/use-session";

export function AppHeader({
	mobileStart,
}: {
	/** On phones, takes the place of the logo. */
	mobileStart?: ReactNode;
}) {
	const isOwner = useSession().user?.is_owner;

	return (
		<header className="flex items-center justify-between gap-3 py-4">
			{mobileStart && <div className="min-w-0 sm:hidden">{mobileStart}</div>}
			<Link
				to={isOwner ? "/calendars" : "/calendar"}
				className={mobileStart ? "hidden sm:block" : undefined}
			>
				<Logo />
			</Link>
			<div className="shrink-0">
				<UserMenu hideNameOnPhones={mobileStart !== undefined} />
			</div>
		</header>
	);
}
