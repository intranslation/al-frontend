import { Title } from "@mantine/core";
import { ErrorState } from "#/core/components/error-state";
import { LoadingState } from "#/core/components/loading-state";
import { Panel } from "#/core/components/panel";
import { Stepper } from "#/core/components/stepper";
import { CalendarStep } from "#/features/booking/components/calendar-step";
import { ExtrasStep } from "#/features/booking/components/extras-step";
import { PaymentStep } from "#/features/booking/components/payment-step";
import {
	type BookingStep,
	useBooking,
} from "#/features/booking/hooks/use-booking";

const labels = ["Calendário", "Opcionais", "Pagamento"];
const position: Record<BookingStep, number> = {
	calendar: 0,
	extras: 1,
	payment: 2,
	done: 3,
};

export function BookingFlow() {
	const booking = useBooking();

	if (booking.bookedDays.isPending) {
		return <LoadingState label="Carregando dias disponíveis" />;
	}
	if (booking.bookedDays.isError) {
		return (
			<ErrorState
				message="Não foi possível carregar os dias disponíveis"
				onRetry={() => booking.bookedDays.refetch()}
			/>
		);
	}
	return (
		<Stepper labels={labels} active={position[booking.step]}>
			{booking.step === "calendar" && (
				<CalendarStep
					days={booking.days}
					bookedDays={booking.bookedDays.data}
					today={booking.today}
					onSelect={booking.selectDays}
					onClear={booking.clearDays}
					onConfirm={booking.goNext}
				/>
			)}
			{booking.step !== "calendar" && (
				<Panel>
					{booking.step === "extras" && (
						<ExtrasStep onBack={booking.goBack} onContinue={booking.goNext} />
					)}
					{booking.step === "payment" && (
						<PaymentStep
							days={booking.days}
							onBack={booking.goBack}
							onPay={booking.goNext}
						/>
					)}
					{booking.step === "done" && (
						<Title order={2} ta="center">
							Reserva concluída
						</Title>
					)}
				</Panel>
			)}
		</Stepper>
	);
}
