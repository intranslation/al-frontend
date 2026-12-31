import { useLogout } from "#/core/api/custom/auth/api";
import { useGetAllauthBrowserV1AuthSession } from "#/core/api/generated/allauth/allauth";

// Not logged in, not allowed, and a session that expired.
const loggedOutStatuses = [401, 403, 410];

/** Who is using the app. */
export function useSession() {
	const session = useGetAllauthBrowserV1AuthSession();
	const logout = useLogout();
	const status = session.error?.status;
	const isLoggedOut =
		status !== undefined && loggedOutStatuses.includes(status);

	return {
		user: session.data?.data.user,
		isPending: session.isPending,
		/** Only when the API says so, and not when it can't be reached. */
		isLoggedOut,
		/** Couldn't find out whether someone is logged in. */
		isError: session.isError && !isLoggedOut,
		refetch: session.refetch,
		logout: logout.mutate,
	};
}
