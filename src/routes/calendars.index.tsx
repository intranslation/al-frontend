import { createFileRoute } from "@tanstack/react-router";
import { CalendarList } from "#/features/calendars/components/calendar-list";

export const Route = createFileRoute("/calendars/")({
	component: CalendarList,
});
