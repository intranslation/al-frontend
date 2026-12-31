import { useSaveSession } from "#/core/api/custom/auth/api";
import { isEmailUnconfirmed } from "#/core/api/custom/auth/types";
import type { ApiError } from "#/core/api/fetcher";
import { usePostAllauthBrowserV1AuthLogin } from "#/core/api/generated/allauth/allauth";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { validateEmail } from "#/features/auth/validation";

interface LoginValues {
	email: string;
	password: string;
}

function validate({ email, password }: LoginValues) {
	const errors: FormErrors<LoginValues> = {};
	const emailError = validateEmail(email);
	if (emailError) errors.email = emailError;
	if (!password) errors.password = "Informe sua senha";
	return errors;
}

export function useLogin() {
	const login = usePostAllauthBrowserV1AuthLogin({
		mutation: { onSuccess: useSaveSession() },
	});
	const form = useForm<LoginValues>({
		initialValues: { email: "", password: "" },
		validate,
		onSubmit: ({ email, password }) =>
			login.mutate({ data: { email: email.trim(), password } }),
	});

	return {
		...form,
		isPending: login.isPending,
		failure: failureOf(login.error),
	};
}

function failureOf(error: ApiError | null) {
	if (!error) return null;
	// Doesn't say which one is wrong, so nobody can find out who has an account.
	if (error.status === 400) return "E-mail ou senha incorretos";
	if (isEmailUnconfirmed(error)) {
		return "Confirme seu e-mail pelo link que enviamos, e depois entre.";
	}
	if (error.status === 429) {
		return "Muitas tentativas. Espere um pouco e tente de novo.";
	}
	return "Não foi possível entrar. Tente novamente.";
}
