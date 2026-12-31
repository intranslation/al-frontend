import { useMutation } from "@tanstack/react-query";
import { useSaveSession } from "#/core/api/custom/auth/api";
import type { ApiError } from "#/core/api/fetcher";
import {
	getAllauthBrowserV1AuthSession,
	postAllauthBrowserV1AuthEmailVerify,
} from "#/core/api/generated/allauth/allauth";

/** Confirms an e-mail with the key from the link that was sent to it. */
export function useVerifyEmail(key: string) {
	const saveSession = useSaveSession();
	const verify = useMutation<void, ApiError, void>({
		mutationFn: async () => {
			// The link often opens in a browser that never used the app. This gets
			// the CSRF cookie, even when the answer is that nobody is logged in.
			await getAllauthBrowserV1AuthSession().catch(() => undefined);
			try {
				saveSession(await postAllauthBrowserV1AuthEmailVerify({ key }));
			} catch (error) {
				// The e-mail is confirmed, but the user still has to log in.
				if ((error as ApiError).status !== 401) throw error;
			}
		},
	});

	return {
		confirm: () => verify.mutate(),
		isPending: verify.isPending,
		isConfirmed: verify.isSuccess,
		isInvalid: verify.error?.status === 400,
		failure:
			verify.isError && verify.error.status !== 400
				? "Não foi possível confirmar seu e-mail. Tente novamente."
				: null,
	};
}
