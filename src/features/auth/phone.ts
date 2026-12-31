export function phoneDigits(phone: string) {
	return phone.replace(/\D/g, "").slice(0, 11);
}

/** Formats as the user types: (11) 91234-5678, or (11) 1234-5678 for landlines. */
export function formatPhone(phone: string) {
	const digits = phoneDigits(phone);
	if (digits.length <= 2) return digits;

	const area = digits.slice(0, 2);
	const number = digits.slice(2);
	if (number.length <= 4) return `(${area}) ${number}`;

	const split = number.length === 9 ? 5 : 4;
	return `(${area}) ${number.slice(0, split)}-${number.slice(split)}`;
}

/** The API keeps the country code, which the forms don't show. */
export const toApiPhone = (phone: string) => `+55${phoneDigits(phone)}`;

export const fromApiPhone = (phone: string) =>
	formatPhone(phone.replace(/^\+55/, ""));
