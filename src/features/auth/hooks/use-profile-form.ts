import { useMutation } from "@tanstack/react-query";
import { useSaveProfile } from "#/core/api/custom/auth/api";
import type { ApiError } from "#/core/api/fetcher";
import { authMePartialUpdate } from "#/core/api/generated/auth/auth";
import type { Profile } from "#/core/api/generated/models";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { cpfDigits, formatCpf, isCpf } from "#/features/auth/cpf";
import { fromApiPhone, toApiPhone } from "#/features/auth/phone";
import { validateEmail, validatePhone } from "#/features/auth/validation";

interface ProfileValues {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	cpf: string;
}

const toValues = (profile: Profile): ProfileValues => ({
	firstName: profile.first_name,
	lastName: profile.last_name,
	email: profile.email,
	phone: fromApiPhone(profile.phone),
	cpf: formatCpf(profile.cpf),
});

const toRequest = (values: ProfileValues) => ({
	first_name: values.firstName.trim(),
	last_name: values.lastName.trim(),
	email: values.email.trim(),
	phone: toApiPhone(values.phone),
	cpf: cpfDigits(values.cpf),
});

/** Only the fields that are different from the saved ones. */
function changesTo(profile: Profile, values: ProfileValues) {
	const saved = Object.values(toRequest(toValues(profile)));
	return Object.fromEntries(
		Object.entries(toRequest(values)).filter(
			([, value], index) => value !== saved[index],
		),
	) as Partial<Profile>;
}

// The names can be empty. Without a phone, the user would be new again.
function validate({ email, phone, cpf }: ProfileValues) {
	const errors: FormErrors<ProfileValues> = {};
	const emailError = validateEmail(email);
	const phoneError = validatePhone(phone);

	if (emailError) errors.email = emailError;
	if (phoneError) errors.phone = phoneError;
	if (!isCpf(cpf)) errors.cpf = "Informe um CPF válido";
	return errors;
}

/** Turns what the API refused into the errors of the form. */
function refusedFields(error: ApiError | null) {
	const errors: FormErrors<ProfileValues> = {};
	if (error?.status !== 400) return errors;

	const body = (error.body ?? {}) as Partial<Record<string, unknown>>;
	if (body.first_name) errors.firstName = "Confira o nome";
	if (body.last_name) errors.lastName = "Confira o sobrenome";
	if (body.email) errors.email = "Confira o e-mail";
	if (body.phone) errors.phone = "Confira o número do telefone";
	if (body.cpf) errors.cpf = "CPF inválido ou já usado em outra conta";
	return errors;
}

/** Changes what the user told us about themselves. */
export function useProfileForm(profile: Profile) {
	const saveProfile = useSaveProfile();
	const save = useMutation<Profile, ApiError, Partial<Profile>>({
		// The API changes only the fields that are sent, but its schema asks for
		// all of them.
		mutationFn: (changes) => authMePartialUpdate(changes as Profile),
		onSuccess: saveProfile,
	});
	const form = useForm<ProfileValues>({
		initialValues: toValues(profile),
		validate,
		onSubmit: (values) =>
			save.mutate(changesTo(profile, values), {
				// A new e-mail is not in use yet, so the field shows the current one.
				onSuccess: ({ email }) => form.setValue("email", email),
				onError: (error) => form.setErrors(refusedFields(error)),
			}),
	});
	const isExplained = Object.keys(refusedFields(save.error)).length > 0;
	const newEmail = save.variables?.email;

	return {
		...form,
		isPending: save.isPending,
		isSaved: save.isSuccess,
		/** Replaces the current e-mail when the user opens the link sent to it. */
		unconfirmedEmail:
			save.isSuccess && newEmail && newEmail !== save.data.email
				? newEmail
				: null,
		failure:
			save.isError && !isExplained
				? "Não foi possível salvar. Tente novamente."
				: null,
	};
}
