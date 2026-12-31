import { Text, Title } from "@mantine/core";
import { useState } from "react";
import { useCalendarsAdditionalsList } from "#/core/api/generated";
import { AddButton } from "#/core/components/add-button";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { Leaf } from "#/core/components/logo";
import { Modal } from "#/core/components/modal";
import { Panel } from "#/core/components/panel";
import { ExtraCard } from "#/features/calendars/components/extra-card";
import { ExtraForm } from "#/features/calendars/components/extra-form";

export function ExtrasSection({ calendarId }: { calendarId: string }) {
	const [isAdding, setIsAdding] = useState(false);
	const extras = useCalendarsAdditionalsList(calendarId);
	const close = () => setIsAdding(false);

	return (
		<section
			aria-labelledby="extras-title" // On phones it covers the rest of the screen, from edge to edge.
			className="relative -mx-2 -mb-8 flex flex-1 flex-col gap-4 overflow-hidden rounded-t-[2rem] bg-(--mantine-primary-color-filled) px-4 pt-6 pb-10 sm:mx-0 sm:mb-0 sm:flex-none sm:rounded-[2rem] sm:p-6"
		>
			<div className="pointer-events-none absolute -right-20 -bottom-16 text-white opacity-15">
				<Leaf className="size-80" />
			</div>
			<div className="relative flex items-center justify-between gap-3 [&_button]:outline-white!">
				<Title order={2} id="extras-title" c="white">
					Opcionais
				</Title>
				<AddButton
					label="Adicionar opcional"
					onClick={() => setIsAdding(true)}
				/>
			</div>

			{extras.isPending && (
				<Panel>
					<LoadingState label="Carregando opcionais" />
				</Panel>
			)}
			{extras.isError && (
				<Panel>
					<ErrorState
						message="Não foi possível carregar os opcionais"
						onRetry={() => extras.refetch()}
					/>
				</Panel>
			)}
			{extras.data?.length === 0 && (
				<Text c="white">
					Nenhum opcional ainda. Adicione o que o cliente pode incluir no
					agendamento.
				</Text>
			)}
			<ul className="relative flex flex-col gap-3">
				{extras.data?.map((extra) => (
					<li key={extra.id}>
						<ExtraCard calendarId={calendarId} extra={extra} />
					</li>
				))}
			</ul>

			<Modal title="Adicionar opcional" opened={isAdding} onClose={close}>
				<ExtraForm calendarId={calendarId} onClose={close} />
			</Modal>
		</section>
	);
}
