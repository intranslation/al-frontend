import type { OwnedCalendar } from "#/core/api/custom/calendars/types";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { MonthView } from "#/core/components/month-view";
import { useCalendarDays } from "#/features/calendars/hooks/use-calendar-days";

const looks = {
	booked: { highlight: "strong", label: "Agendado" },
	available: { highlight: "plain", label: "Disponível" },
	closed: { highlight: "striped", label: "Fechado" },
} as const;

export function CalendarMonth({ calendar }: { calendar: OwnedCalendar }) {
	const { statusOf, initialDay, isPending, isError, refetch } =
		useCalendarDays(calendar);

	if (isPending) return <LoadingState label="Carregando agendamentos" />;
	if (isError) {
		return (
			<ErrorState
				message="Não foi possível carregar os agendamentos"
				onRetry={refetch}
			/>
		);
	}
	return (
		<MonthView
			initialDay={initialDay}
			getDay={(day) => looks[statusOf(day)]}
			legend={Object.values(looks)}
		/>
	);
}
