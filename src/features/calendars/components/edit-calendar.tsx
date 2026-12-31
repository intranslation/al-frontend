import { useCalendarsRead } from "#/core/api/generated";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { CalendarForm } from "#/features/calendars/components/calendar-form";

/** Loads all the settings of a calendar, which the list doesn't have. */
export function EditCalendar({
	calendarId,
	onClose,
}: {
	calendarId: string;
	onClose: () => void;
}) {
	const calendar = useCalendarsRead(calendarId);

	if (calendar.isPending) return <LoadingState label="Carregando calendário" />;
	if (calendar.isError) {
		return (
			<ErrorState
				message="Não foi possível carregar o calendário"
				onRetry={() => calendar.refetch()}
			/>
		);
	}
	return <CalendarForm calendar={calendar.data} onClose={onClose} />;
}
