import { Stepper as MantineStepper } from "@mantine/core";
import type { ReactNode } from "react";

/** Shows the progress through the steps, and the content of the current one. */
export function Stepper({
	labels,
	active,
	children,
}: {
	labels: string[];
	/** Index of the current step. Use `labels.length` when all are done. */
	active: number;
	children: ReactNode;
}) {
	return (
		<div className="flex flex-col gap-6">
			<MantineStepper
				active={active}
				size="sm"
				// Labels go under the circles, which leaves room for the lines between them.
				classNames={{
					steps: "flex-nowrap items-start",
					step: "flex-col gap-1",
					stepBody: "ms-0",
					stepIcon:
						"not-data-completed:bg-white not-data-progress:not-data-completed:border-white",
					// Lines up with the middle of the circles and reaches close to them.
					separator:
						"-mx-2 mt-[17px] not-data-active:bg-(--mantine-color-gray-4)",
				}}
			>
				{labels.map((label, index) => (
					<MantineStepper.Step
						key={label}
						label={label}
						aria-current={index === active ? "step" : undefined}
					/>
				))}
			</MantineStepper>
			{children}
		</div>
	);
}
