import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, vi } from "vitest";
import { server } from "#/core/api/custom/server";

// Mantine reads the color scheme with matchMedia, which jsdom doesn't have.
vi.stubGlobal("matchMedia", (query: string) => ({
	matches: false,
	media: query,
	addEventListener: () => {},
	removeEventListener: () => {},
}));

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));

afterEach(() => {
	// Testing Library only cleans up by itself when Vitest globals are on.
	cleanup();
	server.resetHandlers();
});

afterAll(() => server.close());
