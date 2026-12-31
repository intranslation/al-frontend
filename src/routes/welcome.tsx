import { createFileRoute, Navigate } from "@tanstack/react-router";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { useSession } from "#/core/hooks/use-session";
import { AuthLayout } from "#/features/auth/layouts/auth-layout";
import { Welcome } from "#/features/auth/pages/welcome";

/** `AppLayout` sends new users here from any page of the app. */
export const Route = createFileRoute("/welcome")({
	ssr: false,
	component: WelcomePage,
});

function WelcomePage() {
	const { user, isPending, isError, refetch } = useSession();

	if (isPending) return <LoadingState label="Carregando" />;
	if (isError) {
		return (
			<ErrorState
				message="Não foi possível verificar sua conta"
				onRetry={refetch}
			/>
		);
	}
	if (!user) return <Navigate to="/login" replace />;
	// Also what happens right after the last step, which changes the session.
	if (!user.is_new) {
		return <Navigate to={user.is_owner ? "/calendars" : "/calendar"} replace />;
	}

	return (
		<AuthLayout>
			<Welcome />
		</AuthLayout>
	);
}
