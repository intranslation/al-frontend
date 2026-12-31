import { Text, Title } from "@mantine/core";
import { ButtonLink } from "#/core/components/button-link";
import { Logo } from "#/core/components/logo";
import { FillingCalendar } from "#/features/home/components/filling-calendar";
import { StepCard } from "#/features/home/components/step-card";
import {
	BookingDrawing,
	IncomeDrawing,
	OpenDaysDrawing,
} from "#/features/home/components/step-drawings";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

/** What visitors see first. It speaks to business owners, not to their clients. */
export function Home() {
	return (
		<>
			<div className="overflow-hidden bg-(--mantine-color-forest-9)">
				<header
					className={`${container} flex items-center justify-between gap-3 py-5`}
				>
					<Logo color="white" />
					<ButtonLink to="/login" variant="secondary">
						Entrar
					</ButtonLink>
				</header>
				<section
					className={`${container} grid items-center gap-14 pt-10 pb-16 lg:grid-cols-2 lg:pt-14 lg:pb-24`}
				>
					<div className="flex flex-col items-center gap-6 lg:items-start">
						<Title
							order={1}
							fz="hero"
							fw={700}
							lh={1.1}
							c="white"
							className="text-center text-balance lg:text-left"
						>
							Sua agenda cheia, sem complicação
						</Title>
						<Text
							fz="h3"
							c="forest.1"
							className="max-w-md text-center text-balance lg:text-left"
						>
							Seus clientes escolhem o dia e pagam online. Você acompanha o mês
							enchendo.
						</Text>
						<ButtonLink to="/login" variant="accent" size="lg">
							Começar agora
						</ButtonLink>
					</div>
					<FillingCalendar />
				</section>
			</div>
			<main className={`${container} flex flex-col gap-10 py-16 lg:py-24`}>
				<Title order={2} fz="section" fw={600} ta="center">
					Do dia livre ao dia pago
				</Title>
				<div className="grid gap-5 lg:grid-cols-3">
					<StepCard
						number={1}
						title="Abra seus dias"
						text="Crie um calendário e escolha quando você atende."
					>
						<OpenDaysDrawing />
					</StepCard>
					<StepCard
						number={2}
						title="O cliente reserva"
						text="Ele escolhe um dia livre e já paga, sem troca de mensagens."
					>
						<BookingDrawing />
					</StepCard>
					<StepCard
						number={3}
						title="Acompanhe a receita"
						text="Veja o que já entrou e o que ainda vai entrar no mês."
					>
						<IncomeDrawing />
					</StepCard>
				</div>
				<Text fz="xs" c="gray.7" ta="center">
					Os valores desta página são exemplos.
				</Text>
			</main>
			<section className="bg-(--mantine-color-forest-9)">
				<div
					className={`${container} flex flex-col items-center gap-6 py-16 lg:flex-row lg:justify-between`}
				>
					<Title
						order={2}
						fz="section"
						fw={600}
						c="white"
						className="text-center text-balance"
					>
						Seu próximo mês começa aqui
					</Title>
					<ButtonLink to="/login" variant="accent" size="lg">
						Começar agora
					</ButtonLink>
				</div>
			</section>
		</>
	);
}
