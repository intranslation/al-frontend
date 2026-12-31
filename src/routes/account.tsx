import { createFileRoute, Navigate } from "@tanstack/react-router";
import { AppLayout } from "#/core/components/app-layout";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { useSession } from "#/core/hooks/use-session";
import { Account } from "#/features/auth/pages/account";

export const Route = createFileRoute("/account")({
	ssr: false,
	component: AccountPage,
});

function AccountPage() {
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

	return (
		<AppLayout>
			<Account hasPassword={user.has_usable_password} />
		</AppLayout>
	);
}
