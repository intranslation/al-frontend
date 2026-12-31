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

/** The API sends money as text, in reais: "35.50". */
export const toCents = (price: string) => Math.round(Number(price) * 100);
export const toApiPrice = (cents: number) => (cents / 100).toFixed(2);
