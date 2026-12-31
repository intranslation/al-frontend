import { Text, Title } from "@mantine/core";
import { useState } from "react";
import {
	useCalendarsAdditionalsDelete,
	useReloadCalendars,
} from "#/core/api/custom/calendars/api";
import { useCalendarsAdditionalsPartialUpdate } from "#/core/api/generated";
import type { Additional } from "#/core/api/generated/models";
import { ActionMenu } from "#/core/components/action-menu";
import { ErrorMessage } from "#/core/components/error-message";
import { Modal } from "#/core/components/modal";
import { Panel } from "#/core/components/panel";
import { Switch } from "#/core/components/switch";
import { ExtraForm } from "#/features/calendars/components/extra-form";
import { formatPrice, toCents } from "#/features/calendars/price";

export function ExtraCard({
	calendarId,
	extra,
}: {
	calendarId: string;
	extra: Additional;
}) {
	const [isEditing, setIsEditing] = useState(false);
	const update = useCalendarsAdditionalsPartialUpdate({
		mutation: { onSuccess: useReloadCalendars() },
	});
	const destroy = useCalendarsAdditionalsDelete();
	const close = () => setIsEditing(false);

	const { name, description, price } = extra;
	const additionalId = String(extra.id);
	// Moves the switch right away, without waiting for the answer.
	const isEnabled =
		(update.isPending ? update.variables.data.is_enabled : extra.is_enabled) ??
		true;

	return (
		<Panel>
			<div className="flex flex-col gap-3 p-2">
				<div className="flex items-start justify-between gap-3">
					<div className={`min-w-0 ${isEnabled ? "" : "opacity-60"}`}>
						<Title order={3} c="forest" className="break-words">
							{name}
						</Title>
						{description && (
							<Text c="forest" className="break-words">
								{description}
							</Text>
						)}
					</div>
					<ActionMenu
						label={`Ações de ${name}`}
						color="forest"
						actions={[
							{ label: "Editar", onClick: () => setIsEditing(true) },
							{
								label: "Remover",
								onClick: () => destroy.mutate({ calendarId, additionalId }),
								danger: true,
							},
						]}
					/>
				</div>
				<div className="flex items-center justify-between gap-3">
					<Text
						component="span"
						c="forest"
						fw={500}
						className={isEnabled ? "" : "opacity-60"}
					>
						{Number(price) === 0 ? "Grátis" : formatPrice(toCents(price))}
					</Text>
					<Text component="span" c="forest" className="flex items-center gap-2">
						{isEnabled ? "Ativado" : "Desativado"}
						<Switch
							label={`Ativar ${name}`}
							checked={isEnabled}
							disabled={update.isPending}
							onChange={(is_enabled) =>
								update.mutate({
									calendarId,
									additionalId,
									data: { name, price, is_enabled },
								})
							}
						/>
					</Text>
				</div>
				{(update.isError || destroy.isError) && (
					<ErrorMessage>
						Não foi possível fazer a mudança. Tente novamente.
					</ErrorMessage>
				)}
			</div>
			<Modal title="Editar opcional" opened={isEditing} onClose={close}>
				<ExtraForm calendarId={calendarId} extra={extra} onClose={close} />
			</Modal>
		</Panel>
	);
}
