import {
	createMemoryHistory,
	createRootRoute,
	createRouter,
	RouterProvider,
} from "@tanstack/react-router";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { TestProviders } from "#/core/testing/providers";

export function renderWithProviders(ui: ReactElement) {
	return render(ui, { wrapper: TestProviders });
}

/** For components with links. Shows `ui` at any URL, without the app's routes. */
export function renderWithRouter(ui: ReactElement) {
	const router = createRouter({
		routeTree: createRootRoute({
			component: () => ui,
			notFoundComponent: () => null,
		}),
		history: createMemoryHistory(),
	});
	// The app's router type is registered globally, and this one is different.
	return renderWithProviders(<RouterProvider router={router as never} />);
}
