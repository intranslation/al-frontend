import { Text, Title } from "@mantine/core";
import { Button } from "#/core/components/button";

// The day comes without a time, which JavaScript reads as midnight UTC.
// Formatting in UTC keeps it from shifting to the previous day in Brazil.
const dayFormat = new Intl.DateTimeFormat("pt-BR", {
	dateStyle: "full",
	timeZone: "UTC",
});

export function PaymentStep({
	days,
	onBack,
	onPay,
}: {
	days: string[];
	onBack: () => void;
	onPay: () => void;
}) {
	return (
		<div className="flex flex-col items-center gap-6">
			<Title order={2}>Pagamento</Title>
			<ul aria-label="Dias escolhidos" className="flex flex-col gap-1">
				{days.map((day) => (
					<li key={day}>{dayFormat.format(new Date(day))}</li>
				))}
			</ul>
			<Text c="gray.7">Pagamento simulado. Nada será cobrado.</Text>
			<div className="flex gap-2">
				<Button variant="secondary" onClick={onBack}>
					Voltar
				</Button>
				<Button onClick={onPay}>Pagar</Button>
			</div>
		</div>
	);
}
