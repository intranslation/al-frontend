import { Text, Title } from "@mantine/core";
import { Button } from "#/core/components/button";
import { ErrorMessage } from "#/core/components/error-message";
import { Panel } from "#/core/components/panel";
import { useVerifyEmail } from "#/features/auth/hooks/use-verify-email";

export function VerifyEmail({
	emailKey,
	onContinue,
}: {
	/** Comes in the link sent by e-mail. */
	emailKey: string;
	/** Goes to the login. */
	onContinue: () => void;
}) {
	const { confirm, isPending, isConfirmed, isInvalid, failure } =
		useVerifyEmail(emailKey);

	return (
		<Panel>
			<div className="flex flex-col gap-4 p-2 text-center" aria-live="polite">
				{isConfirmed && (
					<>
						<Title order={2}>E-mail confirmado!</Title>
						<Text>Sua conta está pronta para usar.</Text>
						<Button fullWidth onClick={onContinue}>
							Entrar
						</Button>
					</>
				)}
				{isInvalid && (
					<>
						<Title order={2}>Este link não funciona mais</Title>
						<Text>
							Ele expirou ou já foi usado. Tente entrar na sua conta: se o
							e-mail ainda não estiver confirmado, vamos avisar.
						</Text>
						<Button fullWidth onClick={onContinue}>
							Ir para o login
						</Button>
					</>
				)}
				{!isConfirmed && !isInvalid && (
					<>
						<Title order={2}>Confirme seu e-mail</Title>
						<Text>Falta só este passo para usar sua conta.</Text>
						{failure && <ErrorMessage>{failure}</ErrorMessage>}
						<Button fullWidth loading={isPending} onClick={confirm}>
							Confirmar meu e-mail
						</Button>
					</>
				)}
			</div>
		</Panel>
	);
}
