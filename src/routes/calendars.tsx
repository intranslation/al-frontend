import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { AppHeader } from "#/core/components/app-header";
import { useUserType } from "#/core/stores/user-type";

/** Wraps every page under /calendars, which are all for owners only. */
export const Route = createFileRoute("/calendars")({
	// The user type is saved in the browser, so the server can't know it.
	ssr: false,
	component: OwnerLayout,
});

function OwnerLayout() {
	const isOwner = useUserType(({ userType }) => userType === "owner");
	if (!isOwner) return <Navigate to="/calendar" replace />;

	return (
		<div className="flex min-h-screen flex-col bg-gray-100">
			<AppHeader />
			<main className="mx-auto w-full max-w-3xl p-2 sm:p-4">
				<Outlet />
			</main>
		</div>
	);
}
