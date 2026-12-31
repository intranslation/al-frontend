import { Text } from "@mantine/core";
import { Button } from "#/core/components/button";
import { Checkbox } from "#/core/components/checkbox";
import { ErrorMessage } from "#/core/components/error-message";
import { TextField } from "#/core/components/text-field";
import { NewPasswordField } from "#/features/auth/components/new-password-field";
import { useRegister } from "#/features/auth/hooks/use-register";

export function RegisterForm() {
	const register = useRegister();
	const { values, errors, setValue, submit, isPending, failure } = register;

	if (register.needsConfirmation) {
		return (
			<Text role="status">
				Conta criada! Enviamos um link para <strong>{values.email}</strong>.
				Abra-o para confirmar seu e-mail, e depois entre.
			</Text>
		);
	}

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
			<div className="grid gap-4 sm:grid-cols-2">
				<TextField
					label="Nome"
					autoComplete="given-name"
					value={values.firstName}
					onChange={(value) => setValue("firstName", value)}
					error={errors.firstName}
				/>
				<TextField
					label="Sobrenome"
					autoComplete="family-name"
					value={values.lastName}
					onChange={(value) => setValue("lastName", value)}
					error={errors.lastName}
				/>
			</div>
			<TextField
				type="email"
				label="E-mail"
				autoComplete="email"
				value={values.email}
				onChange={(value) => setValue("email", value)}
				error={errors.email}
			/>
			<NewPasswordField
				label="Senha"
				value={values.password}
				onChange={(value) => setValue("password", value)}
				error={errors.password}
				rules={register.passwordRules}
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
				label="Quero receber novidades da folhinha por e-mail"
				checked={values.emailConsent}
				onChange={(checked) => setValue("emailConsent", checked)}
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
