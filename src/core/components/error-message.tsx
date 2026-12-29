import { Alert } from "@mantine/core";

export function ErrorMessage({ children }: { children: string }) {
	return (
		<Alert color="red" role="alert">
			{children}
		</Alert>
	);
}
