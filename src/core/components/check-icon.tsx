import { ThemeIcon } from "@mantine/core";

/** For the items of a list of benefits. */
export function CheckIcon() {
	return (
		<ThemeIcon size={24} radius="xl">
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				className="size-3.5"
				fill="none"
				stroke="currentColor"
				strokeWidth="3"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path d="M5 13l4 4L19 7" />
			</svg>
		</ThemeIcon>
	);
}
