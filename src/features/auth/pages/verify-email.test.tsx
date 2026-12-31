import { fireEvent, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { renderWithProviders } from "#/core/testing/render";
import { VerifyEmail } from "#/features/auth/pages/verify-email";

test.each([
	["MQ:1abc:xyz", "E-mail confirmado!", "Entrar"],
	["expired", "Este link não funciona mais", "Ir para o login"],
])("with the key %s, says %j and goes to the login", async (key, title, button) => {
	const onContinue = vi.fn();
	renderWithProviders(<VerifyEmail emailKey={key} onContinue={onContinue} />);

	fireEvent.click(screen.getByRole("button", { name: "Confirmar meu e-mail" }));
	expect(await screen.findByRole("heading", { name: title })).toBeDefined();

	fireEvent.click(screen.getByRole("button", { name: button }));
	expect(onContinue).toHaveBeenCalledOnce();
});
