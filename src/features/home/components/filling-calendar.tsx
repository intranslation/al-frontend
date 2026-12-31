import { Text } from "@mantine/core";
import { Leaf } from "#/core/components/logo";

const weekdays = ["D", "S", "T", "Q", "Q", "S", "S"];
const days = Array.from({ length: 31 }, (_, index) => index + 1);
// In the order they get booked. The last one is the day on the receipt.
const bookedDays = [13, 6, 27, 14, 5, 19, 7, 28, 12, 24, 21, 9, 26, 17, 18, 20];
const receiptDay = bookedDays.at(-1);

const startsAt = 500;
const betweenDays = 130;
const delayOf = (position: number) => ({
	animationDelay: `${startsAt + position * betweenDays}ms`,
});

/**
 * A made-up month that gets booked day by day, and then a payment comes in.
 * It is only a drawing, with no real dates, so the server and the browser
 * always agree on it.
 */
export function FillingCalendar() {
	return (
		<div
			aria-hidden="true"
			className="relative mx-auto w-full max-w-md pb-14 sm:pb-10"
		>
			<div className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-2xl sm:p-7">
				<Text fz="h2" fw={500} c="black" className="pl-2">
					Março
				</Text>
				<div className="grid grid-cols-7 gap-1.5 text-center">
					{weekdays.map((letter, index) => (
						<Text
							// biome-ignore lint/suspicious/noArrayIndexKey: letters repeat, and never move
							key={index}
							c="gray.6"
						>
							{letter}
						</Text>
					))}
					{days.map((day) => {
						const position = bookedDays.indexOf(day);
						const isBooked = position !== -1;
						return (
							<div
								key={day}
								className={`flex aspect-square items-center justify-center rounded-full ${
									isBooked
										? "bg-(--mantine-color-sage-5) motion-safe:animate-book"
										: "bg-(--mantine-color-gray-1)"
								} ${day === 1 ? "col-start-2" : ""}`}
								style={isBooked ? delayOf(position) : undefined}
							>
								<Text
									component="span"
									fw={500}
									c={isBooked ? "forest.9" : "black"}
								>
									{day}
								</Text>
							</div>
						);
					})}
				</div>
			</div>
			<div
				className="absolute bottom-0 left-4 flex items-center gap-3 rounded-2xl bg-(--mantine-color-forest-0) py-3 pr-6 pl-3 shadow-xl ring-1 ring-black/5 motion-safe:animate-arrive sm:-left-8"
				style={delayOf(bookedDays.length + 1)}
			>
				<div className="rounded-full bg-(--mantine-color-sage-2) p-2.5 text-(--mantine-color-forest-7)">
					<Leaf className="size-6" />
				</div>
				<div>
					<Text c="gray.7" lh={1.3}>
						Dia {receiptDay} reservado
					</Text>
					<Text fz="h3" fw={700} c="forest" lh={1.3}>
						+ R$ 500,00
					</Text>
				</div>
			</div>
		</div>
	);
}
