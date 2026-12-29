import { useAuthRegister } from "#/core/api/custom/auth/api";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { phoneDigits } from "#/features/auth/phone";
import { validateEmail } from "#/features/auth/validation";

interface RegisterValues {
	name: string;
	email: string;
	phone: string;
	password: string;
	passwordConfirmation: string;
	dataConsent: boolean;
}

export const minPasswordLength = 8;

function validate(values: RegisterValues) {
	const errors: FormErrors<RegisterValues> = {};
	const emailError = validateEmail(values.email);

	if (!values.name.trim()) errors.name = "Informe seu nome";
	if (emailError) errors.email = emailError;
	if (phoneDigits(values.phone).length < 10) {
		errors.phone = "Informe um telefone com DDD";
	}
	if (values.password.length < minPasswordLength) {
		errors.password = `A senha precisa ter pelo menos ${minPasswordLength} caracteres`;
	}
	if (values.passwordConfirmation !== values.password) {
		errors.passwordConfirmation = "As senhas não são iguais";
	}
	if (!values.dataConsent) {
		errors.dataConsent = "É preciso concordar para criar a conta";
	}
	return errors;
}

export function useRegister({ onSuccess }: { onSuccess: () => void }) {
	const register = useAuthRegister();
	const form = useForm<RegisterValues>({
		initialValues: {
			name: "",
			email: "",
			phone: "",
			password: "",
			passwordConfirmation: "",
			dataConsent: false,
		},
		validate,
		onSubmit: ({ name, email, phone, password }) =>
			register.mutate(
				{
					name: name.trim(),
					email: email.trim(),
					phone: phoneDigits(phone),
					password,
					data_consent: true,
				},
				{
					onSuccess,
					onError: (error) => {
						if (error.status === 409) {
							form.setErrors({ email: "Este e-mail já tem uma conta" });
						}
					},
				},
			),
	});

	return {
		...form,
		isPending: register.isPending,
		failure:
			register.error && register.error.status !== 409
				? "Não foi possível criar a conta. Tente novamente."
				: null,
	};
}
