import { Text, Title } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { useOwnedCalendarsRetrieve } from "#/core/api/custom/calendars/api";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { Panel } from "#/core/components/panel";
import { CalendarMonth } from "#/features/calendars/components/calendar-month";
import { ExtrasSection } from "#/features/calendars/components/extras-section";

export function CalendarDetails({ calendarId }: { calendarId: number }) {
	const calendar = useOwnedCalendarsRetrieve(calendarId);

	return (
		<div className="flex flex-col gap-4">
			<Link to="/calendars" className="self-start hover:underline">
				← Voltar para os calendários
			</Link>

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
					<Title order={1} className="break-words">
						{calendar.data.name}
					</Title>
					<Panel flat>
						<CalendarMonth calendar={calendar.data} />
					</Panel>
					<ExtrasSection calendarId={calendarId} />
				</>
			)}
		</div>
	);
}
