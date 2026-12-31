import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "#/core/components/app-layout";
import { BookingFlow } from "#/features/booking/pages/booking-flow";

export const Route = createFileRoute("/calendar")({ component: CalendarPage });

function CalendarPage() {
	return (
		<AppLayout>
			<BookingFlow />
		</AppLayout>
	);
}
