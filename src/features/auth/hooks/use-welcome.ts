import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useUpdateSessionUser } from "#/core/api/custom/auth/api";
import type { ApiError } from "#/core/api/fetcher";
import { authMePartialUpdate } from "#/core/api/generated/auth/auth";
import type { Profile } from "#/core/api/generated/models";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { cpfDigits, isCpf } from "#/features/auth/cpf";
import { toApiPhone } from "#/features/auth/phone";
import { samplePerson } from "#/features/auth/sample-data";
import { validatePhone } from "#/features/auth/validation";

interface WelcomeValues {
	cpf: string;
	phone: string;
	dataConsent: boolean;
}

function validate({ cpf, phone, dataConsent }: WelcomeValues) {
	const errors: FormErrors<WelcomeValues> = {};
	const phoneError = validatePhone(phone);

	if (!isCpf(cpf)) errors.cpf = "Informe um CPF válido";
	if (phoneError) errors.phone = phoneError;
	if (!dataConsent) errors.dataConsent = "É preciso concordar para continuar";
	return errors;
}

/** Turns what the API refused into the errors of the form. */
function refusedFields(error: ApiError | null) {
	const errors: FormErrors<WelcomeValues> = {};
	if (error?.status !== 400) return errors;

	const body = (error.body ?? {}) as Partial<Record<string, unknown>>;
	if (body.cpf) errors.cpf = "Confira o número do CPF";
	if (body.phone) errors.phone = "Confira o número do telefone";
	return errors;
}

/**
 * The first steps of a new user: the welcome, then the rest of their data.
 * Saving that data is what makes the API stop calling them new.
 */
export function useWelcome() {
	const updateUser = useUpdateSessionUser();
	const [step, setStep] = useState(0);

	const save = useMutation<void, ApiError, WelcomeValues>({
		mutationFn: async ({ cpf, phone }) => {
			const change = {
				cpf: cpfDigits(cpf),
				phone: toApiPhone(phone),
				data_consent: true,
				// The welcome is for business owners, so finishing it makes one.
				is_owner: true,
			} satisfies Partial<Profile>;
			// The API changes only the fields that are sent, but its schema asks for
			// all of them.
			await authMePartialUpdate(change as Profile);
			updateUser({ is_new: false, is_owner: true });
		},
	});
	const form = useForm<WelcomeValues>({
		initialValues: {
			cpf: "",
			phone: "",
			dataConsent: false,
			// Only with `npm run dev`: not in tests, and never in a build.
			...(import.meta.env.MODE === "development" && samplePerson()),
		},
		validate,
		onSubmit: (values) =>
			save.mutate(values, {
				onError: (error) => form.setErrors(refusedFields(error)),
			}),
	});
	const isExplained = Object.keys(refusedFields(save.error)).length > 0;

	return {
		...form,
		step,
		goTo: setStep,
		isPending: save.isPending,
		failure:
			save.isError && !isExplained
				? "Não foi possível salvar. Tente novamente."
				: null,
	};
}
