import { Text } from "@mantine/core";
import { useOwnedCalendarsDestroy } from "#/core/api/custom/calendars/api";
import type { OwnedCalendar } from "#/core/api/custom/calendars/types";
import { Button } from "#/core/components/button";
import { ErrorMessage } from "#/core/components/error-message";

export function DeleteCalendar({
	calendar,
	onClose,
}: {
	calendar: OwnedCalendar;
	onClose: () => void;
}) {
	const destroy = useOwnedCalendarsDestroy();
	const { name, bookings_count: count } = calendar;

	return (
		<div className="flex flex-col gap-4">
			{destroy.isError && (
				<ErrorMessage>
					Não foi possível excluir o calendário. Tente novamente.
				</ErrorMessage>
			)}
			<Text>
				Excluir <strong>{name}</strong>? Não dá para desfazer.
			</Text>
			{count > 0 && (
				<Text>
					Ele tem {count} {count === 1 ? "agendamento" : "agendamentos"} de
					clientes.
				</Text>
			)}
			<div className="flex justify-end gap-2">
				<Button variant="secondary" onClick={onClose}>
					Cancelar
				</Button>
				<Button
					variant="danger"
					loading={destroy.isPending}
					onClick={() => destroy.mutate(calendar.id, { onSuccess: onClose })}
				>
					Excluir calendário
				</Button>
			</div>
		</div>
	);
}
