const minLength = 8;

// "José" and "jose" are the same word to whoever is guessing.
const simplify = (text: string) =>
	text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** The names, and the part of an e-mail that comes before the @. */
const wordsOf = (personal: string[]) =>
	personal
		.flatMap((text) => simplify(text).replace(/@.*/, "").split(/\s+/))
		.filter(Boolean);

function hasPersonalWord(password: string, personal: string[]) {
	const simple = simplify(password);
	const letters = simple.replace(/[^a-z]/g, "");
	return wordsOf(personal).some((word) =>
		// Short names are inside many other words, such as "Ana" in "banana".
		word.length < 4 ? letters === word : simple.includes(word),
	);
}

export interface PasswordRule {
	label: string;
	error: string;
	isMet: boolean;
}

/**
 * What a new password needs, to show while the user types. The API also refuses
 * common passwords, which only it can tell.
 */
export const passwordRules = (
	password: string,
	/** Names and e-mails of the user. */
	personal: string[],
): PasswordRule[] => [
	{
		label: `Pelo menos ${minLength} caracteres`,
		error: `A senha precisa ter pelo menos ${minLength} caracteres`,
		isMet: password.length >= minLength,
	},
	{
		label: "Não é só números",
		error: "A senha não pode ter só números",
		isMet: /\D/.test(password),
	},
	{
		label: "Não é muito parecida com seu nome ou e-mail",
		error: "A senha é muito parecida com seu nome ou e-mail",
		isMet: password !== "" && !hasPersonalWord(password, personal),
	},
];

export const passwordError = (rules: PasswordRule[]) =>
	rules.find(({ isMet }) => !isMet)?.error;
