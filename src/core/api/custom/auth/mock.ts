import { HttpResponse, http } from "msw/http";
import type {
	LoginRequest,
	RegisterRequest,
	User,
} from "#/core/api/custom/auth/types";

// Made-up accounts, kept in memory. Reloading the page brings back only the first.
const accounts: { user: User; password: string }[] = [
	{
		user: {
			id: 1,
			name: "Ana Souza",
			email: "ana@example.com",
			phone: "11912345678",
		},
		password: "folhinha123",
	},
];

export const authHandlers = [
	http.post("/api/auth/login/", async ({ request }) => {
		const { email, password } = (await request.json()) as LoginRequest;
		const account = accounts.find(
			({ user, password: saved }) => user.email === email && saved === password,
		);
		return account
			? HttpResponse.json(account.user)
			: HttpResponse.json(null, { status: 401 });
	}),

	http.post("/api/auth/register/", async ({ request }) => {
		const { name, email, phone, password } =
			(await request.json()) as RegisterRequest;
		if (accounts.some(({ user }) => user.email === email)) {
			return HttpResponse.json(null, { status: 409 });
		}
		const user: User = { id: accounts.length + 1, name, email, phone };
		accounts.push({ user, password });
		return HttpResponse.json(user, { status: 201 });
	}),

	http.post("/api/auth/google/", () => HttpResponse.json(accounts[0]?.user)),
];
