import { List, Text, ThemeIcon, Title } from "@mantine/core";
import { Button } from "#/core/components/button";
import { CheckboxCard } from "#/core/components/checkbox-card";
import { ErrorMessage } from "#/core/components/error-message";
import { Panel } from "#/core/components/panel";
import { Stepper } from "#/core/components/stepper";
import { TextField } from "#/core/components/text-field";
import { formatCpf } from "#/features/auth/cpf";
import { useWelcome } from "#/features/auth/hooks/use-welcome";
import { formatPhone } from "#/features/auth/phone";

const benefits = [
	"Criar calendários para os seus negócios",
	"Gerenciar os agendamentos dos seus clientes",
	"Receber todos os seus pagamentos",
];

/** Finishing it changes the session, and the page reacts to it. */
export function Welcome() {
	const { step, goTo, values, errors, setValue, submit, isPending, failure } =
		useWelcome();

	return (
		<Stepper labels={["Boas-vindas", "Finalizar cadastro"]} active={step}>
			<Panel>
				{step === 0 ? (
					<div className="flex flex-col gap-4 p-2">
						<Title order={2}>Boas-vindas à folhinha!</Title>
						<Text>Que bom ter você aqui. Com a folhinha, você pode:</Text>
						<List spacing="sm" center icon={<CheckIcon />}>
							{benefits.map((benefit) => (
								<List.Item key={benefit}>
									<Text component="span">{benefit}</Text>
								</List.Item>
							))}
						</List>
						<Button fullWidth onClick={() => goTo(1)}>
							Continuar
						</Button>
					</div>
				) : (
					<form
						noValidate
						aria-label="Finalizar cadastro"
						className="flex flex-col gap-4 p-2"
						onSubmit={(event) => {
							event.preventDefault();
							submit();
						}}
					>
						<Title order={2}>Finalize seu cadastro</Title>
						<Text>Faltam só estes dados para começar.</Text>
						{failure && <ErrorMessage>{failure}</ErrorMessage>}
						<TextField
							label="CPF"
							inputMode="numeric"
							value={values.cpf}
							onChange={(value) => setValue("cpf", formatCpf(value))}
							error={errors.cpf}
						/>
						<TextField
							type="tel"
							label="Telefone com DDD"
							autoComplete="tel-national"
							value={values.phone}
							onChange={(value) => setValue("phone", formatPhone(value))}
							error={errors.phone}
						/>
						<CheckboxCard
							title="Concordo com o uso dos meus dados"
							description="A folhinha pode guardar meu CPF e meu telefone para criar e gerenciar minha conta."
							checked={values.dataConsent}
							onChange={(checked) => setValue("dataConsent", checked)}
							error={errors.dataConsent}
						/>
						<Button type="submit" fullWidth loading={isPending}>
							Concluir
						</Button>
						<Button variant="secondary" fullWidth onClick={() => goTo(0)}>
							Voltar
						</Button>
					</form>
				)}
			</Panel>
		</Stepper>
	);
}

function CheckIcon() {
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
