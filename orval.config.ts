import { defineConfig } from "orval";

// Run with `npm run api:generate`, with the backend running on port 8000.
export default defineConfig({
	api: {
		input: { target: "http://localhost:8000/swagger.json" },
		output: {
			client: "react-query",
			httpClient: "fetch",
			mode: "tags-split",
			target: "src/core/api/generated/endpoints.ts",
			schemas: "src/core/api/generated/models",
			// Same origin. Where the API really lives is still an open decision.
			baseUrl: "/api",
			// Deletes everything in the generated folder first, so nothing stale stays.
			clean: true,
			override: {
				fetch: {
					// Return the data itself, and throw on error responses. Without this,
					// React Query would treat a 401 or a 500 as a successful result.
					includeHttpResponseReturnType: false,
					forceSuccessResponse: true,
				},
			},
		},
	},
});
