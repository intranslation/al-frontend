import { HttpResponse, http } from "msw/http";
import { afterEach, expect, test } from "vitest";
import { server } from "#/core/api/custom/server";
import { fetcher } from "#/core/api/fetcher";

const setCookie = (cookie: string) => {
	// biome-ignore lint/suspicious/noDocumentCookie: jsdom has no Cookie Store API.
	document.cookie = cookie;
};
afterEach(() => setCookie("csrftoken=; max-age=0"));

test.each([
	["PATCH", "abc123"],
	["GET", null],
])("a %s sends %s as the CSRF token", async (method, token) => {
	setCookie("csrftoken=abc123");
	server.use(
		http.all("/api/test/", ({ request }) =>
			HttpResponse.json(request.headers.get("X-CSRFToken")),
		),
	);

	expect(await fetcher("/api/test/", { method })).toBe(token);
});

test("throws the status and the body of an error", async () => {
	server.use(
		http.get("/api/test/", () =>
			HttpResponse.json({ detail: "No" }, { status: 403 }),
		),
	);

	await expect(fetcher("/api/test/")).rejects.toMatchObject({
		status: 403,
		body: { detail: "No" },
	});
});

test.each([201, 204])("accepts a %i answer without content", async (status) => {
	server.use(http.post("/api/test/", () => new HttpResponse(null, { status })));

	expect(await fetcher("/api/test/", { method: "POST" })).toBeUndefined();
});
