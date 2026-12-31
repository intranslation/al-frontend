import { fetcher } from "#/core/api/fetcher";

/** For the calls that Orval doesn't generate yet. */
export function request<Data>(
	url: string,
	{
		method = "GET",
		body,
		signal,
	}: { method?: string; body?: object; signal?: AbortSignal } = {},
) {
	return fetcher<Data>(url, {
		method,
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
		signal,
	});
}
