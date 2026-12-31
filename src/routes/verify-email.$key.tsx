import { createFileRoute } from "@tanstack/react-router";
import { AuthLayout } from "#/features/auth/layouts/auth-layout";
import { VerifyEmail } from "#/features/auth/pages/verify-email";

/** Where the link in the confirmation e-mail goes. The backend builds it. */
export const Route = createFileRoute("/verify-email/$key")({
	component: VerifyEmailPage,
});

function VerifyEmailPage() {
	const { key } = Route.useParams();
	const navigate = Route.useNavigate();

	return (
		<AuthLayout>
			<VerifyEmail
				emailKey={key}
				onContinue={() => navigate({ to: "/login" })}
			/>
		</AuthLayout>
	);
}
