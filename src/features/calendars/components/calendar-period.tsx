import { Text } from "@mantine/core";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import type { ReactNode } from "react";

const formatDate = (date: string) =>
	dayjs(date).locale("pt-br").format("DD MMM YYYY");

/** The first and the last day, with a line from one to the other. */
export function CalendarPeriod({
	startDate,
	endDate,
}: {
	startDate: string;
	endDate: string;
}) {
	return (
		<dl className="flex items-center gap-2">
			<PeriodEnd
				label="Início"
				date={startDate}
				icon={<path d="m10.5 12.5 4 2.5-4 2.5Z" fill="currentColor" />}
			/>
			<Arrows />
			<PeriodEnd label="Fim" date={endDate} icon={<path d="m9 15 2 2 4-4" />} />
		</dl>
	);
}

function PeriodEnd({
	label,
	date,
	icon,
}: {
	label: string;
	date: string;
	/** Drawn inside a calendar. */
	icon: ReactNode;
}) {
	return (
		<div className="flex shrink-0 items-center gap-2">
			<span className="flex size-9 items-center justify-center rounded-full bg-white/15">
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					className="size-5"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					<rect x="4" y="5" width="16" height="16" rx="3" />
					<path d="M8 3v4M16 3v4M4 10h16" />
					{icon}
				</svg>
			</span>
			<div>
				<Text component="dt" fz="xs" c="forest.1" lh={1.3}>
					{label}
				</Text>
				<Text component="dd" fz={13} fw={600} lh={1.3}>
					{formatDate(date)}
				</Text>
			</div>
		</div>
	);
}

/** A line with an arrow on each end, as wide as the space left. */
function Arrows() {
	return (
		<div
			aria-hidden="true"
			className="flex min-w-0 flex-1 items-center text-(--mantine-color-forest-2)"
		>
			<ArrowHead path="M7 1 2 6l5 5" />
			<div className="-mx-1.5 h-0 flex-1 border-t-2 border-dashed border-current" />
			<ArrowHead path="m1 1 5 5-5 5" />
		</div>
	);
}

function ArrowHead({ path }: { path: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 8 12"
			className="h-3 w-2 shrink-0"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d={path} />
		</svg>
	);
}
