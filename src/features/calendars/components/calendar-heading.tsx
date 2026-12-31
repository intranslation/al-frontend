import { Title } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { useCalendarsRead } from "#/core/api/generated";

/** The name of the calendar, with a button that goes back to the list. */
export function CalendarHeading({ calendarId }: { calendarId: number }) {
	const calendar = useCalendarsRead(String(calendarId));

	return (
		<div className="flex items-center gap-3">
			<Link
				to="/calendars"
				aria-label="Voltar para os calendários"
				className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white hover:bg-white/60"
			>
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					className="size-5"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					<path d="M20 12H4m7-7-7 7 7 7" />
				</svg>
			</Link>
			{calendar.data && (
				<Title order={1} lineClamp={2} className="min-w-0 break-words">
					{calendar.data.name}
				</Title>
			)}
		</div>
	);
}
