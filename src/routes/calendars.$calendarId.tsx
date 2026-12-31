import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "#/core/components/app-layout";
import { CalendarHeading } from "#/features/calendars/components/calendar-heading";
import { CalendarDetails } from "#/features/calendars/pages/calendar-details";

export const Route = createFileRoute("/calendars/$calendarId")({
	component: CalendarPage,
});

function CalendarPage() {
	const calendarId = Number(Route.useParams().calendarId);

	return (
		<AppLayout mobileStart={<CalendarHeading calendarId={calendarId} />}>
			<CalendarDetails calendarId={calendarId} />
		</AppLayout>
	);
}
