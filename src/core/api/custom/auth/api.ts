import {
	type QueryKey,
	useMutation,
	useQuery,
	useQueryClient,
} from "@tanstack/react-query";
import { type ApiError, csrfToken } from "#/core/api/fetcher";
import {
	deleteAllauthBrowserV1AuthSession,
	getAllauthBrowserV1AuthSession,
	getGetAllauthBrowserV1AuthSessionQueryKey,
} from "#/core/api/generated/allauth/allauth";
import type {
	AuthenticatedResponse,
	User,
} from "#/core/api/generated/allauth/models";
import {
	authMeList,
	getAuthMeListQueryKey,
} from "#/core/api/generated/auth/auth";
import type { Profile } from "#/core/api/generated/models";

/**
 * Every way in answers with the session, so there is no need to ask for it
 * again. Use it as `onSuccess`.
 */
export function useSaveSession() {
	const queryClient = useQueryClient();
	return (session: AuthenticatedResponse) => {
		queryClient.setQueryData(
			getGetAllauthBrowserV1AuthSessionQueryKey(),
			session,
		);
	};
}

/** For what changes in the user without a new login. */
export function useUpdateSessionUser() {
	const queryClient = useQueryClient();
	return (change: Partial<User>) => {
		queryClient.setQueryData<AuthenticatedResponse>(
			getGetAllauthBrowserV1AuthSessionQueryKey(),
			(session) =>
				session && {
					...session,
					data: { ...session.data, user: { ...session.data.user, ...change } },
				},
		);
	};
}

// The API sends one profile, but its schema wrongly says that it is a list, so
// Orval's types are wrong too.
const profileKey: QueryKey = getAuthMeListQueryKey();

/** What the user told us about themselves. */
export function useProfile() {
	return useQuery<Profile, ApiError>({
		queryKey: profileKey,
		queryFn: ({ signal }) =>
			authMeList({ signal }) as unknown as Promise<Profile>,
	});
}

/** After a change to the profile, which the session shows a part of. */
export function useSaveProfile() {
	const queryClient = useQueryClient();
	return (profile: Profile) => {
		queryClient.setQueryData<Profile>(profileKey, profile);
		// Only the API knows how it turns the names into the one that is displayed.
		queryClient.invalidateQueries({
			queryKey: getGetAllauthBrowserV1AuthSessionQueryKey(),
		});
	};
}

export function useLogout() {
	const queryClient = useQueryClient();
	return useMutation<void, ApiError, void>({
		mutationFn: async () => {
			try {
				await deleteAllauthBrowserV1AuthSession();
			} catch (error) {
				// This is how the API says that nobody is logged in anymore.
				if ((error as ApiError).status !== 401) throw error;
			}
		},
		onSuccess: () => {
			const queryKey = getGetAllauthBrowserV1AuthSessionQueryKey();
			// The next person on this device must not see this user's data.
			queryClient.removeQueries({
				predicate: (query) => query.queryKey[0] !== queryKey[0],
			});
			return queryClient.resetQueries({ queryKey });
		},
	});
}

/**
 * Leaves the app for Google's page, which comes back to the login. The API only
 * accepts this from a real form, so Orval's client can't be used for it.
 */
export async function goToGoogle() {
	// Gets the CSRF cookie, even when the answer is that nobody is logged in.
	await getAllauthBrowserV1AuthSession().catch(() => undefined);
	const token = csrfToken();
	if (!token) throw new Error("No CSRF cookie");

	const form = document.createElement("form");
	form.method = "POST";
	form.action = "/_allauth/browser/v1/auth/provider/redirect";
	const fields = {
		provider: "google",
		process: "login",
		callback_url: `${window.location.origin}/login`,
		csrfmiddlewaretoken: token,
	};
	for (const [name, value] of Object.entries(fields)) {
		const input = document.createElement("input");
		input.type = "hidden";
		input.name = name;
		input.value = value;
		form.append(input);
	}
	document.body.append(form);
	form.submit();
	form.remove();
}
