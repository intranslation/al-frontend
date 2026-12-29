import { Text } from "@mantine/core";

/** Placeholder logo, until there is a real one. */
export function Logo() {
	return (
		<Text
			component="span"
			c="forest"
			fz="xl"
			fw={700}
			className="flex items-center gap-1.5"
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				className="size-6"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path
					d="M20 4C10 4 5 8.5 5 14c0 3 2 5 5 5 6 0 10-6 10-15Z"
					fill="currentColor"
					fillOpacity="0.2"
				/>
				<path d="M4 21c1.5-5 5-8.5 10-11" />
			</svg>
			folhinha
		</Text>
	);
}
