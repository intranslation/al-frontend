import { Text, Title } from "@mantine/core";
import { useState } from "react";
import { useExtrasList } from "#/core/api/custom/calendars/api";
import { AddButton } from "#/core/components/add-button";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { Modal } from "#/core/components/modal";
import { ExtraCard } from "#/features/calendars/components/extra-card";
import { ExtraForm } from "#/features/calendars/components/extra-form";

export function ExtrasSection({ calendarId }: { calendarId: number }) {
	const [isAdding, setIsAdding] = useState(false);
	const extras = useExtrasList(calendarId);
	const close = () => setIsAdding(false);

	return (
		<section aria-labelledby="extras-title" className="flex flex-col gap-3">
			<div className="flex items-center justify-between gap-3">
				<Title order={2} id="extras-title">
					Opcionais
				</Title>
				<AddButton
					label="Adicionar opcional"
					onClick={() => setIsAdding(true)}
				/>
			</div>

			{extras.isPending && <LoadingState label="Carregando opcionais" />}
			{extras.isError && (
				<ErrorState
					message="Não foi possível carregar os opcionais"
					onRetry={() => extras.refetch()}
				/>
			)}
			{extras.data?.length === 0 && (
				<Text c="gray.7">
					Nenhum opcional ainda. Adicione o que o cliente pode incluir no
					agendamento.
				</Text>
			)}
			<ul className="flex flex-col gap-3">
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
