const reais = new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL",
});

export const formatPrice = (cents: number) => reais.format(cents / 100);

/** Reads what is typed as cents: "3500" is R$ 35,00. */
export function parsePrice(typed: string) {
	const digits = typed.replace(/\D/g, "").slice(0, 8);
	return digits ? Number(digits) : null;
}
