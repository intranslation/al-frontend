import { createFileRoute } from "@tanstack/react-router";
import { CalendarDetails } from "#/features/calendars/components/calendar-details";

export const Route = createFileRoute("/calendars/$calendarId")({
	component: CalendarPage,
});

function CalendarPage() {
	const { calendarId } = Route.useParams();
	return <CalendarDetails calendarId={Number(calendarId)} />;
}
