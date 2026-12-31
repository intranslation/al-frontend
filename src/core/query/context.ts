import { QueryClient } from "@tanstack/react-query";
import type { ApiError } from "#/core/api/fetcher";

export function getContext() {
	const queryClient = new QueryClient({
		defaultOptions: {
			queries: {
				// Asking again won't fix a missing login or a missing calendar.
				retry: (failures, { status = 500 }: ApiError) =>
					status >= 500 && failures < 3,
			},
		},
	});

	return {
		queryClient,
	};
}
