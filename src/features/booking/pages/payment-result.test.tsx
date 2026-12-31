import { fireEvent, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { renderWithProviders } from "#/core/testing/render";
import { PaymentResult } from "#/features/booking/pages/payment-result";

test.each([
	["success", "Tudo certo com o seu pagamento!", "Voltar ao calendário"],
	["failure", "O pagamento não deu certo", "Tentar de novo"],
	["pending", "Falta só o pagamento cair", "Voltar ao calendário"],
] as const)("after a %s, says %j and goes to the calendar", (status, title, button) => {
	const onContinue = vi.fn();
	renderWithProviders(
		<PaymentResult status={status} onContinue={onContinue} />,
	);

	expect(screen.getByRole("heading", { name: title })).toBeDefined();

	fireEvent.click(screen.getByRole("button", { name: button }));
	expect(onContinue).toHaveBeenCalledOnce();
});
