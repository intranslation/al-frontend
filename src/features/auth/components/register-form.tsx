import { Button } from "#/core/components/button";
import { Checkbox } from "#/core/components/checkbox";
import { ErrorMessage } from "#/core/components/error-message";
import { TextField } from "#/core/components/text-field";
import {
	minPasswordLength,
	useRegister,
} from "#/features/auth/hooks/use-register";
import { formatPhone } from "#/features/auth/phone";

export function RegisterForm({ onSuccess }: { onSuccess: () => void }) {
	const { values, errors, setValue, submit, isPending, failure } = useRegister({
		onSuccess,
	});

	return (
		<form
			noValidate
			aria-label="Criar conta"
			className="flex flex-col gap-4"
			onSubmit={(event) => {
				event.preventDefault();
				submit();
			}}
		>
			{failure && <ErrorMessage>{failure}</ErrorMessage>}
			<TextField
				label="Nome"
				autoComplete="name"
				value={values.name}
				onChange={(value) => setValue("name", value)}
				error={errors.name}
			/>
			<TextField
				type="email"
				label="E-mail"
				autoComplete="email"
				value={values.email}
				onChange={(value) => setValue("email", value)}
				error={errors.email}
			/>
			<TextField
				type="tel"
				label="Telefone"
				autoComplete="tel-national"
				value={values.phone}
				onChange={(value) => setValue("phone", formatPhone(value))}
				error={errors.phone}
			/>
			<TextField
				type="password"
				label="Senha"
				description={`Pelo menos ${minPasswordLength} caracteres`}
				autoComplete="new-password"
				value={values.password}
				onChange={(value) => setValue("password", value)}
				error={errors.password}
			/>
			<TextField
				type="password"
				label="Confirmar senha"
				autoComplete="new-password"
				value={values.passwordConfirmation}
				onChange={(value) => setValue("passwordConfirmation", value)}
				error={errors.passwordConfirmation}
			/>
			<Checkbox
				label="Concordo com o uso dos meus dados pessoais para criar e gerenciar minha conta"
				checked={values.dataConsent}
				onChange={(checked) => setValue("dataConsent", checked)}
				error={errors.dataConsent}
			/>
			<Button type="submit" fullWidth loading={isPending}>
				Criar conta
			</Button>
		</form>
	);
}
