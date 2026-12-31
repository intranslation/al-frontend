import { formatCpf, withCheckDigits } from "#/features/auth/cpf";
import { formatPhone } from "#/features/auth/phone";

const randomDigits = (length: number) =>
	Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");

/** Made-up but valid, to fill in forms faster during development. */
export const samplePerson = () => ({
	cpf: formatCpf(withCheckDigits(randomDigits(9))),
	phone: formatPhone(`119${randomDigits(8)}`),
});
