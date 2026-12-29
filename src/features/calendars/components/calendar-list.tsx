import { Text, Title } from "@mantine/core";
import { useState } from "react";
import { useOwnedCalendarsList } from "#/core/api/custom/calendars/api";
import { Button } from "#/core/components/button";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { Modal } from "#/core/components/modal";
import { CalendarCard } from "#/features/calendars/components/calendar-card";
import { CalendarForm } from "#/features/calendars/components/calendar-form";

export function CalendarList() {
	const [isAdding, setIsAdding] = useState(false);
	const calendars = useOwnedCalendarsList();
	const close = () => setIsAdding(false);

	return (
		<div className="flex flex-col gap-4">
			<div className="flex flex-wrap items-center justify-between gap-2">
				<Title order={1}>Calendários</Title>
				<Button onClick={() => setIsAdding(true)}>Adicionar calendário</Button>
			</div>

			{calendars.isPending && <LoadingState label="Carregando calendários" />}
			{calendars.isError && (
				<ErrorState
					message="Não foi possível carregar os calendários"
					onRetry={() => calendars.refetch()}
				/>
			)}
			{calendars.data?.length === 0 && (
				<Text c="gray.7" ta="center" py="xl">
					Você ainda não tem calendários.
				</Text>
			)}
			<ul className="flex flex-col gap-4">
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
