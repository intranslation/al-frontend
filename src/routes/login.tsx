import { Title } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { Logo } from "#/core/components/logo";
import { AuthPanel } from "#/features/auth/components/auth-panel";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
	const navigate = Route.useNavigate();

	return (
		<main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-100 p-2 sm:p-4">
			<Title order={1}>
				<Logo />
			</Title>
			<div className="w-full max-w-md">
				<AuthPanel onSuccess={() => navigate({ to: "/calendar" })} />
			</div>
		</main>
	);
}
