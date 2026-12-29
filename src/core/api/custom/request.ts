/** Same shape as the errors thrown by Orval's client. */
export type ApiError = Error & { status?: number };

export async function request<Data>(
	url: string,
	{
		method = "GET",
		body,
		signal,
	}: { method?: string; body?: object; signal?: AbortSignal } = {},
): Promise<Data> {
	const response = await fetch(url, {
		method,
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
		signal,
	});
	if (!response.ok) {
		const error: ApiError = new Error(`${method} ${url} failed`);
		error.status = response.status;
		throw error;
	}
	// A delete answers with 204 and no content.
	return response.status === 204 ? (undefined as Data) : response.json();
}
