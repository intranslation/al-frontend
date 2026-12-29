import { MantineProvider } from "@mantine/core";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useState } from "react";
import { theme } from "#/core/theme";

/**
 * The same providers as the app, for `render` and `renderHook`. Retries are
 * off, so a test that expects an error doesn't have to wait for them.
 */
export function TestProviders({ children }: { children: ReactNode }) {
	const [queryClient] = useState(
		() => new QueryClient({ defaultOptions: { queries: { retry: false } } }),
	);

	return (
		<QueryClientProvider client={queryClient}>
			<MantineProvider theme={theme} env="test">
				{children}
			</MantineProvider>
		</QueryClientProvider>
	);
}
