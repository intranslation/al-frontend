import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { HttpResponse, http } from "msw/http";
import { afterEach, beforeEach, expect, test } from "vitest";
import { server } from "#/core/api/custom/server";
import { useSession } from "#/core/hooks/use-session";
import { renderWithProviders } from "#/core/testing/render";
import { Account } from "#/features/auth/pages/account";

// The fake login lives here.
beforeEach(() => localStorage.setItem("fake-session", "ana@example.com"));
afterEach(() => localStorage.clear());

function Page() {
	const { user } = useSession();
	if (!user) return null;
	return (
		<>
			<span>Olá, {user.display}</span>
			<Account hasPassword={user.has_usable_password} />
		</>
	);
}

const click = (name: string) =>
	fireEvent.click(screen.getByRole("button", { name }));
const fill = (label: string, value: string) =>
	fireEvent.change(screen.getByLabelText(label), { target: { value } });

test("changes the name and asks to confirm the new e-mail", async () => {
	renderWithProviders(<Page />);

	expect(await screen.findByDisplayValue("(11) 91234-5678")).toBeDefined();
	expect(screen.getByDisplayValue("529.982.247-25")).toBeDefined();
	fill("Sobrenome", "Lima");
	fill("E-mail", "nova@example.com");
	click("Salvar alterações");

	expect(await screen.findByText("Alterações salvas.")).toBeDefined();
	expect(screen.getByText("nova@example.com")).toBeDefined();
	expect(screen.getByDisplayValue("ana@example.com")).toBeDefined();
	expect(await screen.findByText("Olá, Ana Lima")).toBeDefined();
});

test("changes the password after correcting the current one", async () => {
	renderWithProviders(<Page />);
	await screen.findByText(/^Olá/);

	click("Alterar senha");
	const dialog = within(await screen.findByRole("dialog"));
	const fillPassword = (label: string, value: string) =>
		fireEvent.change(dialog.getByLabelText(label), { target: { value } });
	const save = () =>
		fireEvent.click(dialog.getByRole("button", { name: "Salvar senha" }));

	fillPassword("Senha atual", "errada");
	fillPassword("Nova senha", "girassol456");
	fillPassword("Confirmar nova senha", "girassol456");
	save();
	expect(await dialog.findByText("Senha atual incorreta")).toBeDefined();

	fillPassword("Senha atual", "folhinha123");
	save();
	expect(await screen.findByText("Senha salva.")).toBeDefined();
	await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("offers to try again when the data doesn't load", async () => {
	server.use(
		http.get("/api/auth/me/", () => new HttpResponse(null, { status: 500 }), {
			once: true,
		}),
	);
	renderWithProviders(<Page />);

	expect(
		await screen.findByText("Não foi possível carregar seus dados"),
	).toBeDefined();
	click("Tentar novamente");
	expect(await screen.findByLabelText("CPF")).toBeDefined();
});
