import { useSaveSession } from "#/core/api/custom/auth/api";
import {
	isEmailUnconfirmed,
	type SignupRequest,
} from "#/core/api/custom/auth/types";
import type { ApiError } from "#/core/api/fetcher";
import { usePostAllauthBrowserV1AuthSignup } from "#/core/api/generated/allauth/allauth";
import type { ErrorResponse } from "#/core/api/generated/allauth/models";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { passwordError, passwordRules } from "#/features/auth/password";
import { validateEmail } from "#/features/auth/validation";

interface RegisterValues {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	passwordConfirmation: string;
	emailConsent: boolean;
	dataConsent: boolean;
}

const rulesOf = ({ password, firstName, lastName, email }: RegisterValues) =>
	passwordRules(password, [firstName, lastName, email]);

function validate(values: RegisterValues) {
	const errors: FormErrors<RegisterValues> = {};
	const emailError = validateEmail(values.email);
	const weakness = passwordError(rulesOf(values));

	if (!values.firstName.trim()) errors.firstName = "Informe seu nome";
	if (!values.lastName.trim()) errors.lastName = "Informe seu sobrenome";
	if (emailError) errors.email = emailError;
	if (weakness) errors.password = weakness;
	if (values.passwordConfirmation !== values.password) {
		errors.passwordConfirmation = "As senhas não são iguais";
	}
	if (!values.dataConsent) {
		errors.dataConsent = "É preciso concordar para criar a conta";
	}
	return errors;
}

/** Turns what the API refused into the errors of the form. */
function refusedFields(error: ApiError | null) {
	const errors: FormErrors<RegisterValues> = {};
	if (error?.status !== 400) return errors;

	const body = error.body as ErrorResponse | undefined;
	for (const { param, code } of body?.errors ?? []) {
		if (param === "email") {
			errors.email =
				code === "email_taken"
					? "Este e-mail já tem uma conta"
					: "Informe um e-mail válido";
		}
		if (param === "password") {
			errors.password =
				code === "password_too_common"
					? "Esta senha é muito comum. Escolha outra"
					: "Escolha uma senha mais difícil de adivinhar";
		}
	}
	return errors;
}

export function useRegister() {
	const signup = usePostAllauthBrowserV1AuthSignup({
		mutation: { onSuccess: useSaveSession() },
	});
	const form = useForm<RegisterValues>({
		initialValues: {
			firstName: "",
			lastName: "",
			email: "",
			password: "",
			passwordConfirmation: "",
			emailConsent: false,
			dataConsent: false,
		},
		validate,
		onSubmit: ({ firstName, lastName, email, password, emailConsent }) => {
			const data: SignupRequest = {
				first_name: firstName.trim(),
				last_name: lastName.trim(),
				email: email.trim(),
				password,
				data_consent: true,
				email_consent: emailConsent,
			};
			signup.mutate(
				{ data },
				{ onError: (error) => form.setErrors(refusedFields(error)) },
			);
		},
	});

	const needsConfirmation = isEmailUnconfirmed(signup.error);
	const isExplained =
		needsConfirmation || Object.keys(refusedFields(signup.error)).length > 0;

	return {
		...form,
		passwordRules: rulesOf(form.values),
		isPending: signup.isPending,
		/** The account exists, and waits for the link sent to its e-mail. */
		needsConfirmation,
		failure:
			signup.isError && !isExplained
				? "Não foi possível criar a conta. Tente novamente."
				: null,
	};
}
