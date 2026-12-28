import { expect, test } from "vitest";
import { getRouter } from "#/router";

test("each router gets its own query client, so SSR requests never share cached data", () => {
	const first = getRouter().options.context.queryClient;
	const second = getRouter().options.context.queryClient;

	first.setQueryData(["user"], "ana");

	expect(second.getQueryData(["user"])).toBeUndefined();
});
