export function validateEmail(email: string) {
	if (!email.trim()) return "Informe seu e-mail";
	if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Informe um e-mail válido";
}
