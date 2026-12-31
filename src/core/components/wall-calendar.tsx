import type { ReactNode } from "react";

const dayColumns = [46, 68, 90, 112, 134];
const dayRows = [78, 98, 118, 138];

/**
 * A tear-off wall calendar, a "folhinha". The children are SVG shapes drawn on
 * top of it, and can go a little past its edges.
 */
export function WallCalendar({ children }: { children: ReactNode }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 180 176"
			className="w-44 overflow-visible"
			fill="none"
		>
			{/* The pages underneath, a little crooked. */}
			<rect
				x="26"
				y="24"
				width="128"
				height="138"
				rx="14"
				fill="var(--mantine-color-sage-3)"
				transform="rotate(-5 90 93)"
			/>
			{/* The top page, cut where its corner curls. */}
			<path
				d="M40 22h100a14 14 0 0 1 14 14v92l-32 32H40a14 14 0 0 1-14-14V36a14 14 0 0 1 14-14Z"
				fill="var(--mantine-color-forest-0)"
				stroke="var(--mantine-color-forest-7)"
				strokeWidth="2.5"
			/>
			<path
				d="M40 22h100a14 14 0 0 1 14 14v22H26V36a14 14 0 0 1 14-14Z"
				fill="var(--mantine-color-forest-7)"
			/>
			<g fill="var(--mantine-color-sage-3)">
				{dayRows.flatMap((y) =>
					dayColumns.map((x) => (
						<circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
					)),
				)}
			</g>
			<path
				d="M154 128h-20a12 12 0 0 0-12 12v20Z"
				fill="var(--mantine-color-sage-5)"
				stroke="var(--mantine-color-forest-7)"
				strokeWidth="2.5"
				strokeLinejoin="round"
			/>
			<g
				stroke="var(--mantine-color-forest-9)"
				strokeWidth="5"
				strokeLinecap="round"
			>
				<path d="M62 14v16M118 14v16" />
			</g>
			{children}
		</svg>
	);
}

/** The leaf of the logo, to use inside `WallCalendar`. */
export function DrawnLeaf({ transform }: { transform: string }) {
	return (
		<g
			transform={transform}
			stroke="var(--mantine-color-forest-7)"
			strokeWidth="1.2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path
				d="M20 4C10 4 5 8.5 5 14c0 3 2 5 5 5 6 0 10-6 10-15Z"
				fill="var(--mantine-color-sage-4)"
			/>
			<path d="M4 21c1.5-5 5-8.5 10-11" />
		</g>
	);
}
