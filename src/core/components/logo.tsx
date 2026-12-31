import { Text } from "@mantine/core";

/** Placeholder logo, until there is a real one. */
export function Logo({ color = "forest" }: { color?: "forest" | "white" }) {
	return (
		<Text
			component="span"
			c={color}
			ff="heading"
			fz="xl"
			fw={700}
			className="flex items-center gap-1.5"
		>
			<Leaf className="size-6" />
			folhinha
		</Text>
	);
}

/** The leaf of the logo, in the color of the text around it. */
export function Leaf({ className }: { className: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			className={className}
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
	);
}
