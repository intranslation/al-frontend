import { Text } from "@mantine/core";
import dayjs from "dayjs";

/** What goes inside a day of a calendar. Takes a "YYYY-MM-DD" day. */
export function renderDay(day: string) {
	const date = dayjs(day);
	if (!date.isSame(dayjs(), "day")) return date.date();
	return (
		<span className="flex flex-col items-center gap-px">
			<Text component="span" inherit lh={1}>
				{date.date()}
			</Text>
			<Text component="span" fz={10} lh={1} fw={600}>
				hoje
			</Text>
		</span>
	);
}
