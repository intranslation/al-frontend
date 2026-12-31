import { useUpdateSessionUser } from "#/core/api/custom/auth/api";
import type { ApiError } from "#/core/api/fetcher";
import { useAuthChangePasswordCreate } from "#/core/api/generated/auth/auth";
import { type FormErrors, useForm } from "#/core/hooks/use-form";
import { useSession } from "#/core/hooks/use-session";
import { passwordError, passwordRules } from "#/features/auth/password";

interface PasswordValues {
	current: string;
	password: string;
	confirmation: string;
}

/** Turns what the API refused into the errors of the form. */
function refusedFields(error: ApiError | null) {
	const errors: FormErrors<PasswordValues> = {};
	if (error?.status !== 400) return errors;

	const body = (error.body ?? {}) as Partial<Record<string, unknown>>;
	if (body.current_password) errors.current = "Senha atual incorreta";
	if (body.new_password) {
		errors.password = "Escolha uma senha mais difícil de adivinhar";
	}
	return errors;
}

export function useChangePassword({
	hasPassword,
	onChanged,
}: {
	/** People who only use Google have none, and create their first one. */
	hasPassword: boolean;
	onChanged: () => void;
}) {
	const updateUser = useUpdateSessionUser();
	const { user } = useSession();
	const rulesOf = (password: string) =>
		passwordRules(password, user ? [user.display, user.email ?? ""] : []);
	const change = useAuthChangePasswordCreate<ApiError>();
	const form = useForm<PasswordValues>({
		initialValues: { current: "", password: "", confirmation: "" },
		validate: ({ current, password, confirmation }) => {
			const errors: FormErrors<PasswordValues> = {};
			const weakness = passwordError(rulesOf(password));

			if (hasPassword && !current) errors.current = "Informe sua senha atual";
			if (weakness) errors.password = weakness;
			if (confirmation !== password) {
				errors.confirmation = "As senhas não são iguais";
			}
			return errors;
		},
		onSubmit: ({ current, password }) =>
			change.mutate(
				{
					data: {
						...(hasPassword && { current_password: current }),
						new_password: password,
					},
				},
				{
					onSuccess: () => {
						updateUser({ has_usable_password: true });
						onChanged();
					},
					onError: (error) => form.setErrors(refusedFields(error)),
				},
			),
	});
	const isExplained = Object.keys(refusedFields(change.error)).length > 0;

	return {
		...form,
		passwordRules: rulesOf(form.values.password),
		isPending: change.isPending,
		failure:
			change.isError && !isExplained
				? "Não foi possível salvar a senha. Tente novamente."
				: null,
	};
}
