import { Progress, Text } from "@mantine/core";
import { CheckIcon } from "#/core/components/check-icon";

/** The choices of the form that creates a calendar. */
export function OpenDaysDrawing() {
	return (
		<div className="flex flex-col gap-2">
			{["Dias de semana", "Fins de semana", "Feriados"].map((label) => (
				<div
					key={label}
					className="flex items-center justify-between rounded-xl bg-white px-4 py-2.5"
				>
					<Text>{label}</Text>
					<CheckIcon />
				</div>
			))}
		</div>
	);
}

const week = [15, 16, 17, 18, 19, 20, 21];

/** A client picking a day. */
export function BookingDrawing() {
	return (
		<div className="flex flex-col items-center gap-4 rounded-xl bg-white p-4">
			<div className="grid w-full grid-cols-7 gap-1">
				{week.map((day) => (
					<Text
						key={day}
						component="span"
						fw={500}
						c={day === 20 ? "forest.9" : "black"}
						className={`flex aspect-square items-center justify-center rounded-full ${
							day === 20
								? "bg-(--mantine-color-sage-5)"
								: "bg-(--mantine-color-gray-1)"
						}`}
					>
						{day}
					</Text>
				))}
			</div>
			<Text
				component="span"
				fw={600}
				c="white"
				className="rounded-full bg-(--mantine-primary-color-filled) px-5 py-2"
			>
				Confirmar este dia
			</Text>
		</div>
	);
}

/** The money of the month. Adds up to the 16 days of `FillingCalendar`. */
export function IncomeDrawing() {
	return (
		<div className="flex flex-col gap-3 rounded-xl bg-(--mantine-primary-color-filled) p-4 text-white">
			<div>
				<Text fw={500}>Receita</Text>
				<Text fz="h2" fw={600} lh={1.3}>
					R$ 5.500,00
				</Text>
			</div>
			<Progress value={69} color="sage.5" bg="forest.9" radius="xl" />
			<div className="flex items-baseline justify-between gap-2">
				<Text fz="xs">Receita prevista</Text>
				<Text fw={600}>R$ 2.500,00</Text>
			</div>
		</div>
	);
}
