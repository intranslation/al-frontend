import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "#/core/components/app-layout";
import { PaymentResult } from "#/features/booking/pages/payment-result";

export const Route = createFileRoute("/pending")({ component: PendingPage });

function PendingPage() {
	const navigate = Route.useNavigate();

	return (
		<AppLayout>
			<PaymentResult
				status="pending"
				onContinue={() => navigate({ to: "/calendar" })}
			/>
		</AppLayout>
	);
}
