import { Text } from "@mantine/core";
import type { Profile } from "#/core/api/generated/models";
import { Button } from "#/core/components/button";
import { ErrorMessage } from "#/core/components/error-message";
import { TextField } from "#/core/components/text-field";
import { formatCpf } from "#/features/auth/cpf";
import { useProfileForm } from "#/features/auth/hooks/use-profile-form";
import { formatPhone } from "#/features/auth/phone";

export function ProfileForm({ profile }: { profile: Profile }) {
	const form = useProfileForm(profile);
	const { values, errors, setValue, submit } = form;

	return (
		<form
			noValidate
			aria-label="Dados pessoais"
			className="flex flex-col gap-4"
			onSubmit={(event) => {
				event.preventDefault();
				submit();
			}}
		>
			{form.failure && <ErrorMessage>{form.failure}</ErrorMessage>}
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
				description="Para trocar, você vai precisar abrir um link enviado ao novo e-mail"
				autoComplete="email"
				value={values.email}
				onChange={(value) => setValue("email", value)}
				error={errors.email}
			/>
			<TextField
				type="tel"
				label="Telefone com DDD"
				autoComplete="tel-national"
				value={values.phone}
				onChange={(value) => setValue("phone", formatPhone(value))}
				error={errors.phone}
			/>
			<TextField
				label="CPF"
				inputMode="numeric"
				value={values.cpf}
				onChange={(value) => setValue("cpf", formatCpf(value))}
				error={errors.cpf}
			/>
			<Button type="submit" fullWidth loading={form.isPending}>
				Salvar alterações
			</Button>
			{form.isSaved && (
				<Text role="status" c="forest" ta="center">
					Alterações salvas.
				</Text>
			)}
			{form.unconfirmedEmail && (
				<Text role="status" ta="center">
					Enviamos um link para <strong>{form.unconfirmedEmail}</strong>. Abra-o
					para trocar seu e-mail.
				</Text>
			)}
		</form>
	);
}
