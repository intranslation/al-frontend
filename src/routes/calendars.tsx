import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { useSession } from "#/core/hooks/use-session";

/**
 * Wraps every page under /calendars, which are all for owners only. It only
 * decides what the screen shows: the API must check who can do what.
 */
export const Route = createFileRoute("/calendars")({
	ssr: false,
	component: OwnerOnly,
});

function OwnerOnly() {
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
	if (!user.is_owner) return <Navigate to="/calendar" replace />;

	return <Outlet />;
}
