import { fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { useSession } from "#/core/hooks/use-session";
import { renderWithProviders } from "#/core/testing/render";
import { Welcome } from "#/features/auth/pages/welcome";

// The fake login lives here.
afterEach(() => localStorage.clear());

function Page() {
	const { user } = useSession();
	if (!user) return null;
	if (user.is_new) return <Welcome />;
	return `Olá, ${user.display}`;
}

const click = (name: string) =>
	fireEvent.click(screen.getByRole("button", { name }));

test("welcomes a new user, who finishes the account", async () => {
	localStorage.setItem("fake-session", "nina@example.com");
	renderWithProviders(<Page />);

	expect(
		await screen.findByRole("heading", { name: "Boas-vindas à folhinha!" }),
	).toBeDefined();
	expect(screen.getAllByRole("listitem")).toHaveLength(3);
	click("Continuar");

	click("Concluir");
	expect(screen.getByText("Informe um CPF válido")).toBeDefined();
	expect(screen.getByText("Informe um telefone com DDD")).toBeDefined();
	expect(screen.getByText("É preciso concordar para continuar")).toBeDefined();

	fireEvent.change(screen.getByLabelText("CPF"), {
		target: { value: "52998224725" },
	});
	expect(screen.getByDisplayValue("529.982.247-25")).toBeDefined();

	fireEvent.change(screen.getByLabelText("Telefone com DDD"), {
		target: { value: "11912345678" },
	});
	expect(screen.getByDisplayValue("(11) 91234-5678")).toBeDefined();
	fireEvent.click(
		screen.getByRole("checkbox", { name: "Concordo com o uso dos meus dados" }),
	);
	click("Concluir");
	expect(await screen.findByText("Olá, Nina Alves")).toBeDefined();
});
