import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "#/core/components/app-layout";
import { CalendarList } from "#/features/calendars/pages/calendar-list";

export const Route = createFileRoute("/calendars/")({
	component: CalendarsPage,
});

function CalendarsPage() {
	return (
		<AppLayout>
			<CalendarList />
		</AppLayout>
	);
}
