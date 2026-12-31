import { DrawnLeaf, WallCalendar } from "#/core/components/wall-calendar";

const outline = "var(--mantine-color-forest-7)";

/** The day is booked: a check on the calendar, with leaves around it. */
export function SuccessIllustration() {
	return (
		<WallCalendar>
			<circle
				cx="90"
				cy="105"
				r="33"
				fill="var(--mantine-color-sage-5)"
				stroke={outline}
				strokeWidth="2.5"
			/>
			<path
				d="m75 106 11 11 20-23"
				stroke="var(--mantine-color-forest-9)"
				strokeWidth="6"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<DrawnLeaf transform="translate(-26 34) rotate(-20) scale(1.5)" />
			<DrawnLeaf transform="translate(-18 122) rotate(25) scale(1.1)" />
			<DrawnLeaf transform="translate(168 22) rotate(15) scale(1.2)" />
			<DrawnLeaf transform="translate(166 92) rotate(-15) scale(1.6)" />
		</WallCalendar>
	);
}

/** The card was refused: it covers the calendar, marked with an X. */
export function FailureIllustration() {
	return (
		<WallCalendar>
			<g transform="rotate(-8 90 112)">
				<rect
					x="34"
					y="76"
					width="112"
					height="72"
					rx="10"
					fill="white"
					stroke={outline}
					strokeWidth="2.5"
				/>
				<path d="M35 92h110v14H35Z" fill={outline} />
				<path
					d="M48 122h34M48 134h20"
					stroke="var(--mantine-color-sage-4)"
					strokeWidth="5"
					strokeLinecap="round"
				/>
			</g>
			<circle
				cx="142"
				cy="132"
				r="23"
				fill="var(--mantine-color-clay-5)"
				stroke="white"
				strokeWidth="4"
			/>
			<path
				d="m134 124 16 16M150 124l-16 16"
				stroke="white"
				strokeWidth="5"
				strokeLinecap="round"
			/>
		</WallCalendar>
	);
}

/** The payment is on its way: a clock in front of the calendar. */
export function PendingIllustration() {
	return (
		<WallCalendar>
			<DrawnLeaf transform="translate(38 72) scale(2.4)" />
			<circle
				cx="134"
				cy="126"
				r="34"
				fill="white"
				stroke={outline}
				strokeWidth="2.5"
			/>
			<path
				d="M134 100v4M134 148v4M108 126h4M156 126h4"
				stroke="var(--mantine-color-sage-5)"
				strokeWidth="4"
				strokeLinecap="round"
			/>
			<path
				d="M134 110v16l11 8"
				stroke="var(--mantine-color-clay-5)"
				strokeWidth="5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</WallCalendar>
	);
}
