import type { ReactNode } from "react";
import { calendarColors } from "#/core/components/calendar-look";

/**
 * Holds a big calendar. On phones the calendar sits right on the page and fills
 * its width. From tablets up it is a white card.
 */
export function CalendarPanel({ children }: { children: ReactNode }) {
	return (
		<div className={`${calendarColors} sm:rounded-3xl sm:bg-white sm:p-6`}>
			<div className="mx-auto flex flex-col gap-4 sm:max-w-[329px]">
				{children}
			</div>
		</div>
	);
}
