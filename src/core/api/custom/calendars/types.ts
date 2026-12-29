import type { Calendar } from "#/core/api/generated/models";

/** What the owner can change in a calendar. */
export interface CalendarInput extends Omit<Calendar, "id"> {
	/** Every day from start_date to end_date is open, except weekends when this is false. */
	open_on_weekends: boolean;
	/** Specific days without service, such as holidays, as "YYYY-MM-DD". */
	closed_days: string[];
}

/** Something the client can add to a booking, such as an extra service. */
export interface ExtraInput {
	name: string;
	/** Can be empty. */
	description: string;
	/** In cents, so there is no rounding. 0 is free. */
	price_cents: number;
	/** Clients only see the enabled ones. */
	is_enabled: boolean;
}

export interface Extra extends ExtraInput {
	id: number;
}

/** A calendar as its owner sees it. */
export interface OwnedCalendar extends CalendarInput {
	id: number;
	/** How many bookings clients have made in it. */
	bookings_count: number;
}
