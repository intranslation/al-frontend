import { Tabs as MantineTabs } from "@mantine/core";
import type { ReactNode } from "react";

/** Starts on the first tab. */
export function Tabs({
	tabs,
}: {
	tabs: { label: string; content: ReactNode }[];
}) {
	return (
		<MantineTabs defaultValue={tabs[0]?.label}>
			<MantineTabs.List grow>
				{tabs.map(({ label }) => (
					<MantineTabs.Tab key={label} value={label}>
						{label}
					</MantineTabs.Tab>
				))}
			</MantineTabs.List>
			{tabs.map(({ label, content }) => (
				<MantineTabs.Panel key={label} value={label} pt="md">
					{content}
				</MantineTabs.Panel>
			))}
		</MantineTabs>
	);
}
