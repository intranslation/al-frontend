import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useSession } from "#/core/hooks/use-session";
import { AuthLayout } from "#/features/auth/layouts/auth-layout";
import { AuthPanel } from "#/features/auth/pages/auth-panel";

export const Route = createFileRoute("/login")({
	// The API adds it when coming back from Google didn't work.
	validateSearch: ({ error }: Record<string, unknown>): { error?: string } =>
		typeof error === "string" ? { error } : {},
	component: LoginPage,
});

function LoginPage() {
	const { user } = useSession();
	const { error } = Route.useSearch();
	// Also what happens right after a login, which changes the session.
	if (user) {
		return <Navigate to={user.is_owner ? "/calendars" : "/calendar"} replace />;
	}

	return (
		<AuthLayout>
			<AuthPanel googleError={error} />
		</AuthLayout>
	);
}
