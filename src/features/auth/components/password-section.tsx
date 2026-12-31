import { Text, Title } from "@mantine/core";
import { useState } from "react";
import { Button } from "#/core/components/button";
import { Modal } from "#/core/components/modal";
import { Panel } from "#/core/components/panel";
import { PasswordForm } from "#/features/auth/components/password-form";

export function PasswordSection({ hasPassword }: { hasPassword: boolean }) {
	const [isOpen, setIsOpen] = useState(false);
	const [isChanged, setIsChanged] = useState(false);
	const close = () => setIsOpen(false);
	const action = hasPassword ? "Alterar senha" : "Criar senha";

	return (
		<Panel>
			<div className="flex items-center justify-between gap-3 p-2">
				<div>
					<Title order={2} size="h3">
						Senha
					</Title>
					{isChanged && (
						<Text role="status" c="forest">
							Senha salva.
						</Text>
					)}
				</div>
				<Button
					variant="secondary"
					onClick={() => {
						setIsChanged(false);
						setIsOpen(true);
					}}
				>
					{action}
				</Button>
			</div>
			<Modal title={action} opened={isOpen} onClose={close}>
				<PasswordForm
					hasPassword={hasPassword}
					onCancel={close}
					onChanged={() => {
						setIsChanged(true);
						close();
					}}
				/>
			</Modal>
		</Panel>
	);
}
