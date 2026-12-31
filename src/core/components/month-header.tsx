import { ActionIcon, Title } from "@mantine/core";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";

/** Our own header for a calendar: a big month, and arrows to change it. */
export function MonthHeader({
	month,
	onChange,
	minDate,
}: {
	/** Any day of the month, as "YYYY-MM-DD". */
	month: string;
	onChange: (month: string) => void;
	/** Can't go to a month before this day. */
	minDate?: string;
}) {
	const first = dayjs(month).locale("pt-br").startOf("month");
	const move = (months: number) =>
		onChange(first.add(months, "month").format("YYYY-MM-DD"));

	return (
		<div className="flex items-center justify-between gap-3">
			<Title
				order={2}
				fw={500}
				c="black"
				aria-live="polite"
				// On phones, lines up with the letters of the first column.
				className="pl-5 capitalize sm:pl-6"
			>
				{first.format("MMMM YYYY")}
			</Title>
			<div className="flex gap-2">
				<ArrowButton
					label="Mês anterior"
					path="m14 6-6 6 6 6"
					onClick={() => move(-1)}
					disabled={minDate !== undefined && !first.isAfter(minDate)}
				/>
				<ArrowButton
					label="Próximo mês"
					path="m10 6 6 6-6 6"
					onClick={() => move(1)}
				/>
			</div>
		</div>
	);
}

function ArrowButton({
	label,
	path,
	onClick,
	disabled,
}: {
	label: string;
	path: string;
	onClick: () => void;
	disabled?: boolean;
}) {
	return (
		<ActionIcon
			aria-label={label}
			onClick={onClick}
			disabled={disabled}
			variant="white"
			color="black"
			radius="xl"
			size={44}
			className="disabled:bg-white/50"
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				className="size-5"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path d={path} />
			</svg>
		</ActionIcon>
	);
}
