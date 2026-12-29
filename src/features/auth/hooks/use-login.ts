import { useAuthLogin } from "#/core/api/custom/auth/api";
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

export function useLogin({ onSuccess }: { onSuccess: () => void }) {
	const login = useAuthLogin();
	const form = useForm<LoginValues>({
		initialValues: { email: "", password: "" },
		validate,
		onSubmit: ({ email, password }) =>
			login.mutate({ email: email.trim(), password }, { onSuccess }),
	});

	return { ...form, isPending: login.isPending, failure: failureOf(login) };
}

function failureOf({ error }: ReturnType<typeof useAuthLogin>) {
	if (!error) return null;
	// Doesn't say which one is wrong, so nobody can find out who has an account.
	if (error.status === 401) return "E-mail ou senha incorretos";
	return "Não foi possível entrar. Tente novamente.";
}
