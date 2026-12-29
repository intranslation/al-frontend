import { Text, Title } from "@mantine/core";
import { useState } from "react";
import {
	useExtrasDestroy,
	useExtrasUpdate,
} from "#/core/api/custom/calendars/api";
import type { Extra } from "#/core/api/custom/calendars/types";
import { ActionMenu } from "#/core/components/action-menu";
import { ErrorMessage } from "#/core/components/error-message";
import { Modal } from "#/core/components/modal";
import { Panel } from "#/core/components/panel";
import { Switch } from "#/core/components/switch";
import { ExtraForm } from "#/features/calendars/components/extra-form";
import { formatPrice } from "#/features/calendars/price";

export function ExtraCard({
	calendarId,
	extra,
}: {
	calendarId: number;
	extra: Extra;
}) {
	const [isEditing, setIsEditing] = useState(false);
	const update = useExtrasUpdate(calendarId);
	const destroy = useExtrasDestroy(calendarId);
	const close = () => setIsEditing(false);

	const { id, name, description, price_cents } = extra;
	// Moves the switch right away, without waiting for the answer.
	const isEnabled = update.isPending
		? update.variables.is_enabled
		: extra.is_enabled;

	return (
		<Panel flat>
			<div className="flex flex-col gap-3 p-2 sm:p-0">
				<div className="flex items-start justify-between gap-3">
					<div className={`min-w-0 ${isEnabled ? "" : "opacity-60"}`}>
						<Title order={3} className="break-words">
							{name}
						</Title>
						{description && (
							<Text c="gray.7" className="break-words">
								{description}
							</Text>
						)}
					</div>
					<ActionMenu
						label={`Ações de ${name}`}
						actions={[
							{ label: "Editar", onClick: () => setIsEditing(true) },
							{
								label: "Remover",
								onClick: () => destroy.mutate(id),
								danger: true,
							},
						]}
					/>
				</div>
				<div className="flex items-center justify-between gap-3">
					<Text
						component="span"
						fw={500}
						className={isEnabled ? "" : "opacity-60"}
					>
						{price_cents === 0 ? "Grátis" : formatPrice(price_cents)}
					</Text>
					<Text component="span" c="gray.7" className="flex items-center gap-2">
						{isEnabled ? "Ativado" : "Desativado"}
						<Switch
							label={`Ativar ${name}`}
							checked={isEnabled}
							disabled={update.isPending}
							onChange={(is_enabled) => update.mutate({ ...extra, is_enabled })}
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
