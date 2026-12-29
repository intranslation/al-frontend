import { StartClient } from "@tanstack/react-start/client";
import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";

async function startApiMocks() {
	// Mocks never run in production. In development they are on by default.
	if (!import.meta.env.DEV || import.meta.env.VITE_API_MOCKS === "false") {
		return;
	}
	const { worker } = await import("#/core/api/custom/browser");
	await worker.start({ onUnhandledFrame: "bypass" });
}

// The mocks must be ready before the first component makes a request.
startApiMocks().then(() => {
	startTransition(() => {
		hydrateRoot(
			document,
			<StrictMode>
				<StartClient />
			</StrictMode>,
		);
	});
});
