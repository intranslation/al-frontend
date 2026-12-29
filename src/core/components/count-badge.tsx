import { Badge, Text } from "@mantine/core";

/** A number with a legend that says what it counts. */
export function CountBadge({
	count,
	legend,
}: {
	count: number;
	legend: string;
}) {
	return (
		<Text component="span" c="gray.7" className="flex items-center gap-1.5">
			<Badge variant="light" size="lg">
				{count}
			</Badge>
			{legend}
		</Text>
	);
}
