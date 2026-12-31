import { Text, Title } from "@mantine/core";
import { Button } from "#/core/components/button";
import { Panel } from "#/core/components/panel";

/** Takes the place of the list until the first calendar is created. */
export function NoCalendars({ onAdd }: { onAdd: () => void }) {
	return (
		<Panel color="transparent">
			<div className="flex flex-col items-center gap-6 px-4 py-10">
				<WallCalendar />
				<div className="flex flex-col gap-2">
					<Title order={2} size="h3" ta="center">
						Você ainda não tem calendários
					</Title>
					<Text c="gray.7" ta="center">
						Crie o primeiro para começar a organizar seus dias.
					</Text>
				</div>
				<Button variant="accent" icon={<PlusIcon />} onClick={onAdd}>
					Criar calendário
				</Button>
			</div>
		</Panel>
	);
}

function PlusIcon() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			className="size-4"
			stroke="currentColor"
			strokeWidth="2.5"
			strokeLinecap="round"
		>
			<path d="M12 5v14M5 12h14" />
		</svg>
	);
}

const dayColumns = [46, 68, 90, 112, 134];
const dayRows = [78, 98, 118, 138];

/** A tear-off wall calendar, a "folhinha", with a leaf on its page. */
function WallCalendar() {
	return (
		<svg aria-hidden="true" viewBox="0 0 180 176" className="w-44" fill="none">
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
			{/* The leaf of the logo. */}
			<g
				transform="translate(56 74) scale(2.8)"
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
		</svg>
	);
}
