import type { ApiError } from "#/core/api/fetcher";
import type {
	AuthenticationResponse,
	SignupBody,
} from "#/core/api/generated/allauth/models";

/** The API doesn't document or save the extra fields yet. */
export type SignupRequest = SignupBody & {
	first_name: string;
	last_name: string;
	data_consent: true;
	/** Whether the user agreed to receive e-mails. */
	email_consent: boolean;
};

/** Whether the API waits for one more step before letting the user in. */
export function hasPendingFlow(error: ApiError | null, flow: string) {
	if (error?.status !== 401) return false;
	const body = error.body as AuthenticationResponse | undefined;
	return !!body?.data?.flows.some(
		({ id, is_pending }) => id === flow && is_pending,
	);
}

/** The account is fine, but its e-mail must be confirmed before using it. */
export const isEmailUnconfirmed = (error: ApiError | null) =>
	hasPendingFlow(error, "verify_email");
