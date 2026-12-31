export function cpfDigits(cpf: string) {
	return cpf.replace(/\D/g, "").slice(0, 11);
}

/** Formats as the user types: 529.982.247-25. */
export function formatCpf(cpf: string) {
	const digits = cpfDigits(cpf);
	const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 9)];
	const start = parts.filter(Boolean).join(".");
	return digits.length > 9 ? `${start}-${digits.slice(9)}` : start;
}

/** The last two digits are calculated from the ones before them. */
function checkDigit(digits: string) {
	const sum = [...digits].reduce(
		(total, digit, index) =>
			total + Number(digit) * (digits.length + 1 - index),
		0,
	);
	return String(((sum * 10) % 11) % 10);
}

export function withCheckDigits(nineDigits: string) {
	const ten = nineDigits + checkDigit(nineDigits);
	return ten + checkDigit(ten);
}

/** Catches typos. It can't tell whether the CPF exists. */
export function isCpf(cpf: string) {
	const digits = cpfDigits(cpf);
	// Repeated digits pass the calculation, but nobody has such a CPF.
	if (digits.length !== 11 || /^(\d)\1+$/.test(digits)) return false;
	return digits === withCheckDigits(digits.slice(0, 9));
}
