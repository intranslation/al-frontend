import { Text, Title } from "@mantine/core";
import { Button } from "#/core/components/button";

export function ExtrasStep({
	onBack,
	onContinue,
}: {
	onBack: () => void;
	onContinue: () => void;
}) {
	return (
		<div className="flex flex-col items-center gap-6">
			<Title order={2}>Opcionais</Title>
			<Text c="gray.7">Em breve.</Text>
			<div className="flex gap-2">
				<Button variant="secondary" onClick={onBack}>
					Voltar
				</Button>
				<Button onClick={onContinue}>Continuar</Button>
			</div>
		</div>
	);
}
