import { Text, Title } from "@mantine/core";
import type { ReactNode } from "react";
import { Panel } from "#/core/components/panel";

/** One step of how the app works, with a drawing of the screen it happens in. */
export function StepCard({
	number,
	title,
	text,
	children,
}: {
	number: number;
	title: string;
	text: string;
	/** The drawing. Screen readers skip it. */
	children: ReactNode;
}) {
	return (
		<Panel>
			<div className="flex flex-col gap-5">
				<div
					aria-hidden="true"
					className="flex h-52 flex-col justify-center rounded-2xl bg-(--mantine-color-sage-1) p-5"
				>
					{children}
				</div>
				<div className="flex flex-col gap-1 px-2 pb-3">
					<Title order={3} fw={600}>
						{number}. {title}
					</Title>
					<Text c="gray.7">{text}</Text>
				</div>
			</div>
		</Panel>
	);
}
