import { Text, Title } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { CalendarSummary } from "#/core/api/custom/calendars/types";
import { ActionMenu } from "#/core/components/action-menu";
import { Leaf } from "#/core/components/logo";
import { Modal } from "#/core/components/modal";
import { Panel } from "#/core/components/panel";
import { CalendarNumbers } from "#/features/calendars/components/calendar-numbers";
import { CalendarPeriod } from "#/features/calendars/components/calendar-period";
import { DeleteCalendar } from "#/features/calendars/components/delete-calendar";
import { EditCalendar } from "#/features/calendars/components/edit-calendar";
import { describeOpenDays } from "#/features/calendars/open-days";

export function CalendarCard({ calendar }: { calendar: CalendarSummary }) {
	const [openModal, setOpenModal] = useState<"edit" | "delete" | null>(null);
	const close = () => setOpenModal(null);
	const { name, blocked_days, closed_dates } = calendar;

	return (
		<div className="relative rounded-3xl ring-2 ring-(--mantine-color-forest-2)">
			<Panel color="green">
				<div className="flex flex-col gap-3 p-2">
					<div className="flex items-center justify-between gap-3">
						<div className="flex min-w-0 items-center gap-2">
							<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-(--mantine-primary-color-filled)">
								<Leaf className="size-5" />
							</span>
							<div className="min-w-0">
								<Title order={2} size="h3" className="break-words">
									<Link
										to="/calendars/$calendarId"
										params={{ calendarId: String(calendar.id) }}
										className="outline-white! hover:underline"
									>
										{/* Makes the whole card clickable. */}
										<span aria-hidden="true" className="absolute inset-0" />
										{name}
									</Link>
								</Title>
								{blocked_days && closed_dates && (
									<Text c="forest.1">
										{describeOpenDays({ blocked_days, closed_dates })}
									</Text>
								)}
							</div>
						</div>
						{/* Stays above the link that covers the card. */}
						<div className="relative">
							<ActionMenu
								label={`Ações de ${name}`}
								color="white"
								actions={[
									{ label: "Editar", onClick: () => setOpenModal("edit") },
									{
										label: "Excluir",
										onClick: () => setOpenModal("delete"),
										danger: true,
									},
								]}
							/>
						</div>
					</div>
					<CalendarPeriod
						startDate={calendar.start_date}
						endDate={calendar.end_date}
					/>
					<CalendarNumbers calendar={calendar} />
				</div>
				<Modal
					title="Editar calendário"
					opened={openModal === "edit"}
					onClose={close}
				>
					<EditCalendar calendarId={String(calendar.id)} onClose={close} />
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
