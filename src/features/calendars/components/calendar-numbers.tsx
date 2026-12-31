import { Text } from "@mantine/core";
import type { CalendarSummary } from "#/core/api/generated/models";
import { formatPrice, toCents } from "#/features/calendars/price";

/** How a calendar is doing. Looks like the numbers on the page of the calendar. */
export function CalendarNumbers({ calendar }: { calendar: CalendarSummary }) {
	const numbers = [
		{ label: "Próximos agendamentos", value: calendar.upcoming_bookings },
		{
			label: "Receita do mês",
			value: formatPrice(toCents(calendar.income_this_month)),
		},
		{ label: "Dias livres", value: calendar.available_days },
		{ label: "Fins de semana livres", value: calendar.open_weekends },
	];

	return (
		<dl className="grid grid-cols-2 gap-x-4 gap-y-3">
			{numbers.map(({ label, value }) => (
				<div key={label} className="flex flex-col justify-between">
					<Text component="dt" fz="xs" c="forest.1">
						{label}
					</Text>
					<Text component="dd" ff="heading" fz="h3" fw={600} lh={1.4}>
						{value}
					</Text>
				</div>
			))}
		</dl>
	);
}
