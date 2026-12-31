import { useState } from "react";
import type { CalendarDetails } from "#/core/api/generated/models";
import { Button } from "#/core/components/button";
import { Modal } from "#/core/components/modal";
import { MonthView } from "#/core/components/month-view";
import { CalendarForm } from "#/features/calendars/components/calendar-form";
import { MonthKpis } from "#/features/calendars/components/month-kpis";
import { useCalendarDays } from "#/features/calendars/hooks/use-calendar-days";

const looks = {
	booked: { look: "strong", label: "Agendado" },
	available: { look: "plain", label: "Disponível" },
	closed: { look: "striped", label: "Fechado" },
} as const;

export function CalendarMonth({ calendar }: { calendar: CalendarDetails }) {
	const [isEditing, setIsEditing] = useState(false);
	const close = () => setIsEditing(false);
	const { statusOf, initialDay } = useCalendarDays(calendar);
	const [month, setMonth] = useState(initialDay);

	return (
		<div className="flex flex-col gap-3">
			<div className="flex justify-end">
				<Button
					variant="accent"
					size="xs"
					icon={<PencilIcon />}
					onClick={() => setIsEditing(true)}
				>
					Editar calendário
				</Button>
			</div>
			<MonthView
				month={month}
				onMonthChange={setMonth}
				getDay={(day) => looks[statusOf(day)]}
			/>
			<MonthKpis calendar={calendar} month={month} />
			<Modal title="Editar calendário" opened={isEditing} onClose={close}>
				<CalendarForm calendar={calendar} onClose={close} />
			</Modal>
		</div>
	);
}

function PencilIcon() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			className="size-3.5"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4ZM13.5 6.5l4 4" />
		</svg>
	);
}
