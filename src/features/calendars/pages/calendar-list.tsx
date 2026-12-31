import { Title } from "@mantine/core";
import { useState } from "react";
import { useCalendarsList } from "#/core/api/generated";
import { AddButton } from "#/core/components/add-button";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { Modal } from "#/core/components/modal";
import { CalendarCard } from "#/features/calendars/components/calendar-card";
import { CalendarForm } from "#/features/calendars/components/calendar-form";
import { NoCalendars } from "#/features/calendars/components/no-calendars";

export function CalendarList() {
	const [isAdding, setIsAdding] = useState(false);
	const calendars = useCalendarsList();
	const isEmpty = calendars.data?.length === 0;
	const open = () => setIsAdding(true);
	const close = () => setIsAdding(false);

	return (
		<div className="flex flex-col gap-4">
			{/* As tall as the button, so the page doesn't move when it appears. */}
			<div className="flex min-h-11 items-center justify-between gap-3">
				<Title order={1}>Calendários</Title>
				{!calendars.isPending && !isEmpty && (
					<AddButton label="Adicionar calendário" onClick={open} />
				)}
			</div>

			{calendars.isPending && <LoadingState label="Carregando calendários" />}
			{calendars.isError && (
				<ErrorState
					message="Não foi possível carregar os calendários"
					onRetry={() => calendars.refetch()}
				/>
			)}
			{isEmpty && <NoCalendars onAdd={open} />}
			<ul className="flex flex-col gap-3">
				{calendars.data?.map((calendar) => (
					<li key={calendar.id}>
						<CalendarCard calendar={calendar} />
					</li>
				))}
			</ul>

			<Modal title="Adicionar calendário" opened={isAdding} onClose={close}>
				<CalendarForm onClose={close} />
			</Modal>
		</div>
	);
}
