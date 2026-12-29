import { Text } from "@mantine/core";
import { Panel } from "#/core/components/panel";
import { Tabs } from "#/core/components/tabs";
import { GoogleButton } from "#/features/auth/components/google-button";
import { LoginForm } from "#/features/auth/components/login-form";
import { RegisterForm } from "#/features/auth/components/register-form";

export function AuthPanel({ onSuccess }: { onSuccess: () => void }) {
	return (
		<Panel>
			<div className="flex flex-col gap-4 p-2 sm:p-0">
				<GoogleButton onSuccess={onSuccess} />
				<Text c="gray.7" ta="center">
					ou use seu e-mail
				</Text>
				<Tabs
					tabs={[
						{ label: "Entrar", content: <LoginForm onSuccess={onSuccess} /> },
						{
							label: "Criar conta",
							content: <RegisterForm onSuccess={onSuccess} />,
						},
					]}
				/>
			</div>
		</Panel>
	);
}
