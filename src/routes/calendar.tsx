import { createFileRoute } from "@tanstack/react-router";
import { AppHeader } from "#/core/components/app-header";
import { BookingFlow } from "#/features/booking/components/booking-flow";

export const Route = createFileRoute("/calendar")({ component: CalendarPage });

function CalendarPage() {
	return (
		<div className="flex min-h-screen flex-col bg-gray-100">
			<AppHeader />
			<main className="flex flex-1 items-center justify-center p-2 sm:p-4">
				<BookingFlow />
			</main>
		</div>
	);
}
