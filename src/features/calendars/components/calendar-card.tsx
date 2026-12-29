import { Text, Title } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import dayjs from "dayjs";
import { useState } from "react";
import type { OwnedCalendar } from "#/core/api/custom/calendars/types";
import { Button } from "#/core/components/button";
import { CountBadge } from "#/core/components/count-badge";
import { Modal } from "#/core/components/modal";
import { Panel } from "#/core/components/panel";
import { CalendarForm } from "#/features/calendars/components/calendar-form";
import { DeleteCalendar } from "#/features/calendars/components/delete-calendar";
import { describeOpenDays } from "#/features/calendars/open-days";

const formatDate = (date: string) => dayjs(date).format("DD/MM/YYYY");

export function CalendarCard({ calendar }: { calendar: OwnedCalendar }) {
	const [openModal, setOpenModal] = useState<"edit" | "delete" | null>(null);
	const close = () => setOpenModal(null);
	const { name, bookings_count: count } = calendar;

	return (
		<div className="relative">
			<Panel>
				<div className="flex flex-col gap-4 p-2 sm:flex-row sm:items-center sm:justify-between sm:p-0">
					<div className="flex min-w-0 flex-col gap-1">
						<Title order={2} size="h3" className="break-words">
							<Link
								to="/calendars/$calendarId"
								params={{ calendarId: String(calendar.id) }}
								className="hover:underline"
							>
								{/* Makes the whole card clickable. */}
								<span aria-hidden="true" className="absolute inset-0" />
								{name}
							</Link>
						</Title>
						<Text c="gray.7">
							{formatDate(calendar.start_date)} a{" "}
							{formatDate(calendar.end_date)}
						</Text>
						<Text c="gray.7">{describeOpenDays(calendar)}</Text>
						<CountBadge
							count={count}
							legend={count === 1 ? "agendamento" : "agendamentos"}
						/>
					</div>
					{/* Stays above the link that covers the card. */}
					<div className="relative flex shrink-0 gap-2">
						<Button
							variant="secondary"
							label={`Editar ${name}`}
							onClick={() => setOpenModal("edit")}
						>
							Editar
						</Button>
						<Button
							variant="secondary"
							label={`Excluir ${name}`}
							onClick={() => setOpenModal("delete")}
						>
							Excluir
						</Button>
					</div>
				</div>
				<Modal
					title="Editar calendário"
					opened={openModal === "edit"}
					onClose={close}
				>
					<CalendarForm calendar={calendar} onClose={close} />
				</Modal>
				<Modal
					title="Excluir calendário"
					opened={openModal === "delete"}
					onClose={close}
				>
					<DeleteCalendar calendar={calendar} onClose={close} />
				</Modal>
			</Panel>
		</div>
	);
}
