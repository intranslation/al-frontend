import dayjs from "dayjs";
import { useState } from "react";
import { useBookedDaysList } from "#/core/api/custom/bookings/api";

const steps = ["calendar", "extras", "payment", "done"] as const;

export type BookingStep = (typeof steps)[number];

/** Rules of a booking: which days can be chosen, and when each step can move on. */
export function useBooking() {
	const bookedDays = useBookedDaysList();
	const [days, setDays] = useState<string[]>([]);
	const [step, setStep] = useState<BookingStep>("calendar");

	const today = dayjs().format("YYYY-MM-DD");

	function isAvailable(day: string) {
		return (
			bookedDays.isSuccess && !bookedDays.data.includes(day) && day >= today
		);
	}

	function move(offset: 1 | -1) {
		const target = steps[steps.indexOf(step) + offset];
		if (target) setStep(target);
	}

	return {
		bookedDays,
		today,
		step,
		days,
		selectDays: (next: string[]) => setDays(next.filter(isAvailable).sort()),
		clearDays: () => setDays([]),
		goNext: () => {
			if (days.length > 0) move(1);
		},
		goBack: () => {
			if (step !== "done") move(-1);
		},
	};
}
