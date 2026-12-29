import { Modal as MantineModal, Text } from "@mantine/core";
import type { ReactNode } from "react";

/** Its content starts fresh every time it opens. */
export function Modal({
	title,
	opened,
	onClose,
	children,
}: {
	title: string;
	opened: boolean;
	onClose: () => void;
	children: ReactNode;
}) {
	return (
		<MantineModal
			// The modal already puts this inside a heading, so a Title would repeat it.
			title={
				<Text component="span" fz="h2" fw={600}>
					{title}
				</Text>
			}
			opened={opened}
			onClose={onClose}
			centered
			radius="lg"
			closeButtonProps={{ "aria-label": "Fechar" }}
		>
			{children}
		</MantineModal>
	);
}
