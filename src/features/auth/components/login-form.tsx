import { Button } from "#/core/components/button";
import { ErrorMessage } from "#/core/components/error-message";
import { TextField } from "#/core/components/text-field";
import { useLogin } from "#/features/auth/hooks/use-login";

export function LoginForm({ onSuccess }: { onSuccess: () => void }) {
	const { values, errors, setValue, submit, isPending, failure } = useLogin({
		onSuccess,
	});

	return (
		<form
			noValidate
			aria-label="Entrar"
			className="flex flex-col gap-4"
			onSubmit={(event) => {
				event.preventDefault();
				submit();
			}}
		>
			{failure && <ErrorMessage>{failure}</ErrorMessage>}
			<TextField
				type="email"
				label="E-mail"
				autoComplete="email"
				value={values.email}
				onChange={(value) => setValue("email", value)}
				error={errors.email}
			/>
			<TextField
				type="password"
				label="Senha"
				autoComplete="current-password"
				value={values.password}
				onChange={(value) => setValue("password", value)}
				error={errors.password}
			/>
			<Button type="submit" fullWidth loading={isPending}>
				Entrar
			</Button>
		</form>
	);
}
