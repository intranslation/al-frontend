import { Text } from "@mantine/core";
import { Button } from "#/core/components/button";
import { ErrorMessage } from "#/core/components/error-message";
import { TextField } from "#/core/components/text-field";
import { NewPasswordField } from "#/features/auth/components/new-password-field";
import { useChangePassword } from "#/features/auth/hooks/use-change-password";

export function PasswordForm({
	hasPassword,
	onChanged,
	onCancel,
}: {
	hasPassword: boolean;
	onChanged: () => void;
	onCancel: () => void;
}) {
	const form = useChangePassword({ hasPassword, onChanged });
	const { values, errors, setValue, submit, isPending, failure } = form;

	return (
		<form
			noValidate
			className="flex flex-col gap-4"
			onSubmit={(event) => {
				event.preventDefault();
				submit();
			}}
		>
			{failure && <ErrorMessage>{failure}</ErrorMessage>}
			{hasPassword && (
				<TextField
					type="password"
					label="Senha atual"
					autoComplete="current-password"
					value={values.current}
					onChange={(value) => setValue("current", value)}
					error={errors.current}
				/>
			)}
			<NewPasswordField
				label="Nova senha"
				value={values.password}
				onChange={(value) => setValue("password", value)}
				error={errors.password}
				rules={form.passwordRules}
			/>
			<TextField
				type="password"
				label="Confirmar nova senha"
				autoComplete="new-password"
				value={values.confirmation}
				onChange={(value) => setValue("confirmation", value)}
				error={errors.confirmation}
			/>
			<Text c="gray.7">Seus outros aparelhos vão sair da conta.</Text>
			<div className="flex justify-end gap-2">
				<Button variant="secondary" onClick={onCancel}>
					Cancelar
				</Button>
				<Button type="submit" loading={isPending}>
					Salvar senha
				</Button>
			</div>
		</form>
	);
}
