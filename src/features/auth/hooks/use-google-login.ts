import { useMutation } from "@tanstack/react-query";
import { goToGoogle, useSaveSession } from "#/core/api/custom/auth/api";
import { hasPendingFlow } from "#/core/api/custom/auth/types";
import type { ApiError } from "#/core/api/fetcher";
import {
	postAllauthBrowserV1AuthLogin,
	useGetAllauthBrowserV1AuthSession,
} from "#/core/api/generated/allauth/allauth";

const failed = "Não foi possível entrar com o Google. Tente novamente.";

/**
 * Logs in on Google's page, which then brings the user back to the login.
 * `returnError` is what the API adds to that address when it didn't work.
 */
export function useGoogleLogin(returnError?: string) {
	const saveSession = useSaveSession();
	const session = useGetAllauthBrowserV1AuthSession();
	const google = useMutation<void, ApiError, void>({
		mutationFn: async () => {
			// The mocks can't answer when the browser leaves the page.
			if (import.meta.env.DEV && import.meta.env.VITE_API_MOCKS !== "false") {
				const ana = { email: "ana@example.com", password: "folhinha123" };
				saveSession(await postAllauthBrowserV1AuthLogin(ana));
				return;
			}
			await goToGoogle();
		},
	});

	function failure() {
		if (google.isPending) return null;
		if (google.isError) return failed;
		if (returnError === "cancelled") return "Você cancelou o login do Google.";
		if (returnError) return failed;
		// Google knows the user, but the API couldn't create the account.
		if (hasPendingFlow(session.error, "provider_signup")) {
			return "Já existe uma conta com o e-mail do seu Google. Entre com sua senha.";
		}
		return null;
	}

	return {
		login: () => google.mutate(),
		isPending: google.isPending,
		failure: failure(),
	};
}
