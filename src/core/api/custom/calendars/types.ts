import type {
	CalendarDetails,
	CalendarSummary as Summary,
} from "#/core/api/generated/models";

/**
 * A calendar in the owner's list. The API doesn't send its open days there yet,
 * so they are optional and the screen hides them when they are missing.
 */
export type CalendarSummary = Summary &
	Partial<Pick<CalendarDetails, "blocked_days" | "closed_dates">>;
