import { Progress, RingProgress, Skeleton, Text } from "@mantine/core";
import dayjs from "dayjs";
import type { ReactNode } from "react";
import type { CalendarDetails } from "#/core/api/generated/models";
import { ErrorState } from "#/core/components/error-state";
import { Panel } from "#/core/components/panel";
import { useMonthKpis } from "#/features/calendars/hooks/use-month-kpis";
import { formatPrice } from "#/features/calendars/price";

const signed = new Intl.NumberFormat("pt-BR", { signDisplay: "exceptZero" });

/** The money and the bookings of a month, side by side. */
export function MonthKpis({
	calendar,
	month,
}: {
	calendar: CalendarDetails;
	/** Any day of the month, as "YYYY-MM-DD". */
	month: string;
}) {
	const kpis = useMonthKpis(calendar, month);
	const { bookedDays, occupancy, occupancyChange } = kpis;
	const previousMonth = dayjs(month)
		.startOf("month")
		.subtract(1, "month")
		.locale("pt-br")
		.format("MMM");

	return (
		<div className="grid grid-cols-2 gap-3 [&>*]:p-4">
			<Panel color="green">
				{kpis.isError ? (
					<ErrorState
						message="Não foi possível carregar a receita"
						onRetry={() => kpis.refetch()}
					/>
				) : (
					<dl className="flex h-full flex-col justify-between gap-4">
						<Kpi main label="Receita">
							{!kpis.isPending && formatPrice(kpis.earned)}
						</Kpi>
						<div>
							<dd className="pb-3">
								<Progress
									value={kpis.earnedShare}
									aria-label="Parte da receita do mês já recebida"
									color="sage.5"
									bg="forest.9"
									radius="xl"
									transitionDuration={400}
								/>
							</dd>
							<Kpi label="Receita prevista">
								{!kpis.isPending && formatPrice(kpis.upcoming)}
							</Kpi>
						</div>
					</dl>
				)}
			</Panel>
			<Panel color="green">
				<dl className="flex h-full flex-col justify-between gap-4">
					<Kpi main label="Agendados">
						{bookedDays === 1 ? "1 dia" : `${bookedDays} dias`}
					</Kpi>
					<div className="flex items-center gap-2.5">
						{/* The ring has space around it. This lines it up with the text above. */}
						<dd className="-ml-1.5">
							<RingProgress
								size={60}
								thickness={6}
								roundCaps
								rootColor="forest.9"
								// With round caps, 0% would still draw a dot.
								sections={
									occupancy ? [{ value: occupancy, color: "sage.5" }] : []
								}
								transitionDuration={400}
								label={
									<Text fz="xs" fw={600} ta="center">
										{occupancy === null ? "–" : `${occupancy}%`}
									</Text>
								}
							/>
						</dd>
						<div>
							<Text component="dt" fz="xs" fw={500}>
								Ocupação
							</Text>
							<Text component="dd" fz="xs" lh={1.3}>
								{occupancyChange === null
									? `sem dados de ${previousMonth}`
									: `${signed.format(occupancyChange)} p.p. vs.\u00a0${previousMonth}`}
							</Text>
						</div>
					</div>
				</dl>
			</Panel>
		</div>
	);
}

function Kpi({
	label,
	main,
	children,
}: {
	label: string;
	/** The biggest number of its card. */
	main?: boolean;
	/** Shows a placeholder while it is false. */
	children: ReactNode;
}) {
	return (
		<div>
			<Text component="dt" fz={main ? "md" : "xs"} fw={500}>
				{label}
			</Text>
			<Text
				component="dd"
				ff="heading"
				fz={main ? "h2" : "h3"}
				fw={600}
				lh={1.3}
			>
				{children || <Skeleton component="span" display="block" h={31} />}
			</Text>
		</div>
	);
}
