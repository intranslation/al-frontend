import { HttpResponse, http } from "msw/http";
import type { SignupRequest } from "#/core/api/custom/auth/types";
import type { User } from "#/core/api/generated/allauth/models";
import type { ChangePassword, Profile } from "#/core/api/generated/models";

const allauth = "/_allauth/browser/v1/auth";

interface Account {
	user: User & { email: string };
	password: string;
	profile: Pick<
		Profile,
		"first_name" | "last_name" | "phone" | "cpf" | "data_consent"
	>;
}

// Made-up accounts, kept in memory. Reloading the page brings back only these.
const accounts: Account[] = [
	{
		email: "ana@example.com",
		first_name: "Ana",
		last_name: "Souza",
		phone: "+5511912345678",
		cpf: "52998224725",
		is_owner: true,
		is_new: false,
	},
	{
		email: "caio@example.com",
		first_name: "Caio",
		last_name: "Reis",
		phone: "+5521987654321",
		cpf: "11144477735",
		is_owner: false,
		is_new: false,
	},
	{
		email: "nina@example.com",
		first_name: "Nina",
		last_name: "Alves",
		phone: "",
		cpf: "",
		is_owner: false,
		is_new: true,
	},
].map(({ email, is_owner, is_new, ...profile }, index) => ({
	user: {
		id: index + 1,
		email,
		display: `${profile.first_name} ${profile.last_name}`,
		is_owner,
		is_new,
		has_usable_password: true,
	},
	password: "folhinha123",
	profile: { ...profile, data_consent: !is_new },
}));

// Plays the part of the session cookie, so reloading the page keeps the login.
const sessionKey = "fake-session";

function logIn(user: Account["user"]) {
	localStorage.setItem(sessionKey, user.email);
	return session(user);
}

function currentAccount() {
	const email = localStorage.getItem(sessionKey);
	return accounts.find(({ user }) => user.email === email);
}

const profileOf = ({ user, profile }: Account): Profile => ({
	...profile,
	id: user.id,
	email: user.email,
	is_owner: user.is_owner,
	is_new: user.is_new,
});

const session = (user: User) =>
	HttpResponse.json({
		status: 200,
		data: { user, methods: [] },
		meta: { is_authenticated: true },
	});

const loggedOut = () =>
	HttpResponse.json(
		{
			status: 401,
			data: { flows: [{ id: "login" }, { id: "signup" }] },
			meta: { is_authenticated: false },
		},
		{ status: 401 },
	);

const inputError = (param: string, code: string) =>
	HttpResponse.json(
		{ status: 400, errors: [{ param, code, message: code }] },
		{ status: 400 },
	);

export const authHandlers = [
	http.get(`${allauth}/session`, () => {
		const user = currentAccount()?.user;
		return user ? session(user) : loggedOut();
	}),

	http.delete(`${allauth}/session`, () => {
		localStorage.removeItem(sessionKey);
		return loggedOut();
	}),

	http.post(`${allauth}/login`, async ({ request }) => {
		const { email, password } = (await request.json()) as SignupRequest;
		const account = accounts.find(
			({ user, password: saved }) => user.email === email && saved === password,
		);
		return account
			? logIn(account.user)
			: inputError("password", "email_password_mismatch");
	}),

	http.post(`${allauth}/signup`, async ({ request }) => {
		const input = (await request.json()) as SignupRequest;
		const { first_name, last_name, email, password, is_owner = false } = input;
		if (accounts.some(({ user }) => user.email === email)) {
			return inputError("email", "email_taken");
		}
		const user = {
			id: accounts.length + 1,
			display: `${first_name} ${last_name}`,
			email,
			is_owner,
			is_new: true,
			has_usable_password: true,
		};
		accounts.push({
			user,
			password,
			profile: {
				first_name,
				last_name,
				phone: "",
				cpf: "",
				data_consent: true,
			},
		});
		return logIn(user);
	}),

	http.get("/api/auth/me/", () => {
		const account = currentAccount();
		return account
			? HttpResponse.json(profileOf(account))
			: new HttpResponse(null, { status: 403 });
	}),

	// A new e-mail changes nothing here: it waits for the link sent to it.
	http.patch("/api/auth/me/", async ({ request }) => {
		const account = currentAccount();
		if (!account) return new HttpResponse(null, { status: 403 });
		const { user, profile } = account;
		const { email, is_owner, ...change } =
			(await request.json()) as Partial<Profile>;
		Object.assign(profile, change);
		user.display = `${profile.first_name} ${profile.last_name}`.trim();
		user.is_new = !(profile.cpf && profile.phone && profile.data_consent);
		user.is_owner ||= is_owner === true;
		return HttpResponse.json(profileOf(account));
	}),

	http.post("/api/auth/change-password/", async ({ request }) => {
		const account = currentAccount();
		if (!account) return new HttpResponse(null, { status: 403 });
		const input = (await request.json()) as ChangePassword;
		if (
			account.user.has_usable_password &&
			input.current_password !== account.password
		) {
			return HttpResponse.json(
				{ current_password: ["Wrong password"] },
				{ status: 400 },
			);
		}
		account.password = input.new_password;
		account.user.has_usable_password = true;
		return HttpResponse.json({}, { status: 201 });
	}),

	// Every key works, except "expired".
	http.post(`${allauth}/email/verify`, async ({ request }) => {
		const { key } = (await request.json()) as { key: string };
		return key === "expired"
			? inputError("key", "invalid_or_expired_key")
			: loggedOut();
	}),
];
