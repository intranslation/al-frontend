import { Text, Title } from "@mantine/core";
import { Button } from "#/core/components/button";
import { Panel } from "#/core/components/panel";
import { DrawnLeaf, WallCalendar } from "#/core/components/wall-calendar";

/** Takes the place of the list until the first calendar is created. */
export function NoCalendars({ onAdd }: { onAdd: () => void }) {
	return (
		<Panel color="transparent">
			<div className="flex flex-col items-center gap-6 px-4 py-10">
				<WallCalendar>
					<DrawnLeaf transform="translate(56 74) scale(2.8)" />
				</WallCalendar>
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
