import { Alert, Button } from "@mantine/core";

export function ErrorState({
	message,
	onRetry,
}: {
	message: string;
	onRetry: () => void;
}) {
	return (
		<Alert color="red" title={message}>
			<Button variant="light" color="red" onClick={onRetry}>
				Tentar novamente
			</Button>
		</Alert>
	);
}
