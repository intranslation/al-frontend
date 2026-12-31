import { Text } from "@mantine/core";
import { useCalendarsRead } from "#/core/api/generated";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { CalendarHeading } from "#/features/calendars/components/calendar-heading";
import { CalendarMonth } from "#/features/calendars/components/calendar-month";
import { ExtrasSection } from "#/features/calendars/components/extras-section";

export function CalendarDetails({ calendarId }: { calendarId: number }) {
	const calendar = useCalendarsRead(String(calendarId));

	return (
		<div className="flex flex-1 flex-col gap-8 pt-4 sm:pt-0">
			{/* Phones show it in the header instead. */}
			<div className="hidden sm:block">
				<CalendarHeading calendarId={calendarId} />
			</div>

			{calendar.isPending && <LoadingState label="Carregando calendário" />}
			{calendar.isError &&
				(calendar.error.status === 404 ? (
					<Text ta="center" py="xl">
						Este calendário não existe.
					</Text>
				) : (
					<ErrorState
						message="Não foi possível carregar o calendário"
						onRetry={() => calendar.refetch()}
					/>
				))}
			{calendar.data && (
				<>
					<CalendarMonth calendar={calendar.data} />
					<ExtrasSection calendarId={String(calendarId)} />
				</>
			)}
		</div>
	);
}
