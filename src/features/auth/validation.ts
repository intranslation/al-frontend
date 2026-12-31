import { phoneDigits } from "#/features/auth/phone";

export function validateEmail(email: string) {
	if (!email.trim()) return "Informe seu e-mail";
	if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Informe um e-mail válido";
}

export function validatePhone(phone: string) {
	if (phoneDigits(phone).length < 10) return "Informe um telefone com DDD";
}
