import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "#/core/components/app-layout";
import { PaymentResult } from "#/features/booking/pages/payment-result";

export const Route = createFileRoute("/failure")({ component: FailurePage });

function FailurePage() {
	const navigate = Route.useNavigate();

	return (
		<AppLayout>
			<PaymentResult
				status="failure"
				onContinue={() => navigate({ to: "/calendar" })}
			/>
		</AppLayout>
	);
}
