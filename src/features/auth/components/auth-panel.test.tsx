import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { renderWithProviders } from "#/core/testing/render";
import { AuthPanel } from "#/features/auth/components/auth-panel";

function setup() {
	const onSuccess = vi.fn();
	renderWithProviders(<AuthPanel onSuccess={onSuccess} />);
	return onSuccess;
}

const openRegister = () =>
	fireEvent.click(screen.getByRole("tab", { name: "Criar conta" }));

function form(name: string) {
	const inside = within(screen.getByRole("form", { name }));
	return {
		fill: (label: string, value: string) =>
			fireEvent.change(inside.getByLabelText(label), { target: { value } }),
		check: () => fireEvent.click(inside.getByRole("checkbox")),
		submit: () => fireEvent.click(inside.getByRole("button", { name })),
	};
}

test("logs in after correcting a wrong password", async () => {
	const onSuccess = setup();
	const login = form("Entrar");

	login.fill("E-mail", "ana@example.com");
	login.fill("Senha", "errada");
	login.submit();
	expect((await screen.findByRole("alert")).textContent).toBe(
		"E-mail ou senha incorretos",
	);

	login.fill("Senha", "folhinha123");
	login.submit();
	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
});

test("creates an account after fixing the errors", async () => {
	const onSuccess = setup();
	openRegister();
	const register = form("Criar conta");

	register.fill("Nome", "Bia Lima");
	register.fill("E-mail", "bia@example.com");
	register.fill("Telefone", "11912345678");
	register.fill("Senha", "folhinha123");
	register.fill("Confirmar senha", "outra");
	register.submit();

	expect(screen.getByText("As senhas não são iguais")).toBeDefined();
	expect(
		screen.getByText("É preciso concordar para criar a conta"),
	).toBeDefined();
	expect(screen.getByDisplayValue("(11) 91234-5678")).toBeDefined();

	register.fill("Confirmar senha", "folhinha123");
	register.check();
	register.submit();
	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
});

test("logs in with Google", async () => {
	const onSuccess = setup();

	fireEvent.click(
		screen.getByRole("button", { name: "Continuar com o Google" }),
	);

	await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
});
