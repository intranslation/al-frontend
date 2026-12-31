import { Text, Title } from "@mantine/core";
import { Button } from "#/core/components/button";
import { Panel } from "#/core/components/panel";
import {
	FailureIllustration,
	PendingIllustration,
	SuccessIllustration,
} from "#/features/booking/components/payment-illustrations";

const results = {
	success: {
		Illustration: SuccessIllustration,
		title: "Tudo certo com o seu pagamento!",
		text: "Sua reserva está confirmada. Agora é só esperar o grande dia chegar.",
		button: "Voltar ao calendário",
	},
	failure: {
		Illustration: FailureIllustration,
		title: "O pagamento não deu certo",
		text: "Isso às vezes acontece. Confira os dados ou escolha outra forma de pagamento e tente de novo.",
		button: "Tentar de novo",
	},
	pending: {
		Illustration: PendingIllustration,
		title: "Falta só o pagamento cair",
		text: "Ele ainda está sendo processado, e isso pode levar um tempinho. Você não precisa pagar de novo.",
		button: "Voltar ao calendário",
	},
};

/** Where the user lands after paying. */
export function PaymentResult({
	status,
	onContinue,
}: {
	status: keyof typeof results;
	/** Goes to the calendar, where a booking starts. */
	onContinue: () => void;
}) {
	const { Illustration, title, text, button } = results[status];

	return (
		<div className="flex flex-1 flex-col justify-center">
			<Panel>
				<div className="flex flex-col items-center gap-8 px-4 py-10">
					<Illustration />
					<div className="flex flex-col gap-2">
						<Title order={1} ta="center">
							{title}
						</Title>
						<Text c="gray.7" ta="center">
							{text}
						</Text>
					</div>
					<Button onClick={onContinue}>{button}</Button>
				</div>
			</Panel>
		</div>
	);
}
