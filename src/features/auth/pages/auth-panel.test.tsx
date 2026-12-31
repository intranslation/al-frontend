import { fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { useSession } from "#/core/hooks/use-session";
import { renderWithProviders } from "#/core/testing/render";
import { AuthPanel } from "#/features/auth/pages/auth-panel";

// Google only has a fake login with the mocks on, whatever `.env.local` says.
beforeEach(() => vi.stubEnv("VITE_API_MOCKS", "true"));
afterEach(() => vi.unstubAllEnvs());
// The fake login lives here.
afterEach(() => localStorage.clear());

function Page() {
	const { user } = useSession();
	return user ? `Olá, ${user.display}` : <AuthPanel />;
}

const openRegister = () =>
	fireEvent.click(screen.getByRole("tab", { name: "Criar conta" }));

function form(name: string) {
	const inside = within(screen.getByRole("form", { name }));
	return {
		fill: (label: string, value: string) =>
			fireEvent.change(inside.getByLabelText(label), { target: { value } }),
		check: (label: RegExp) => fireEvent.click(inside.getByLabelText(label)),
		submit: () => fireEvent.click(inside.getByRole("button", { name })),
	};
}

test("logs in after correcting a wrong password", async () => {
	renderWithProviders(<Page />);
	const login = form("Entrar");

	login.fill("E-mail", "ana@example.com");
	login.fill("Senha", "errada");
	login.submit();
	expect((await screen.findByRole("alert")).textContent).toBe(
		"E-mail ou senha incorretos",
	);

	login.fill("Senha", "folhinha123");
	login.submit();
	expect(await screen.findByText("Olá, Ana Souza")).toBeDefined();
});

test("creates an account after fixing the errors", async () => {
	renderWithProviders(<Page />);
	openRegister();
	const register = form("Criar conta");

	register.fill("Nome", "Bia");
	register.fill("Sobrenome", "Lima");
	register.fill("E-mail", "bia@example.com");
	register.fill("Senha", "folhinha123");
	register.fill("Confirmar senha", "outra");
	register.submit();

	expect(screen.getByText("As senhas não são iguais")).toBeDefined();
	expect(
		screen.getByText("É preciso concordar para criar a conta"),
	).toBeDefined();

	register.fill("Confirmar senha", "folhinha123");
	register.check(/^Concordo/);
	register.submit();
	expect(await screen.findByText("Olá, Bia Lima")).toBeDefined();
});

test("logs in with Google", async () => {
	renderWithProviders(<Page />);

	fireEvent.click(
		screen.getByRole("button", { name: "Continuar com o Google" }),
	);

	expect(await screen.findByText("Olá, Ana Souza")).toBeDefined();
});
