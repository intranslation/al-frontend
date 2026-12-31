import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "#/core/components/app-layout";
import { PaymentResult } from "#/features/booking/pages/payment-result";

export const Route = createFileRoute("/success")({ component: SuccessPage });

function SuccessPage() {
	const navigate = Route.useNavigate();

	return (
		<AppLayout>
			<PaymentResult
				status="success"
				onContinue={() => navigate({ to: "/calendar" })}
			/>
		</AppLayout>
	);
}
