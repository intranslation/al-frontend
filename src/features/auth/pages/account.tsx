import { Title } from "@mantine/core";
import { useProfile } from "#/core/api/custom/auth/api";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { Panel } from "#/core/components/panel";
import { PasswordSection } from "#/features/auth/components/password-section";
import { ProfileForm } from "#/features/auth/components/profile-form";

export function Account({ hasPassword }: { hasPassword: boolean }) {
	const profile = useProfile();

	return (
		<div className="flex flex-col gap-4">
			<Title order={1}>Minha conta</Title>
			{profile.isPending && <LoadingState label="Carregando seus dados" />}
			{profile.isLoadingError && (
				<ErrorState
					message="Não foi possível carregar seus dados"
					onRetry={() => profile.refetch()}
				/>
			)}
			{profile.data && (
				<Panel>
					<div className="flex flex-col gap-4 p-2">
						<Title order={2} size="h3">
							Dados pessoais
						</Title>
						<ProfileForm profile={profile.data} />
					</div>
				</Panel>
			)}
			<PasswordSection hasPassword={hasPassword} />
		</div>
	);
}
