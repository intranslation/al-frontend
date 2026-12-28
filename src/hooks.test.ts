import { expect, test } from "vitest";

// Lists file paths only. The files themselves are never loaded.
const files = Object.keys(import.meta.glob("/src/**/*.{ts,tsx}"));

const isTest = (path: string) => /\.test\.tsx?$/.test(path);
const isHook = (path: string) =>
	!isTest(path) && /\/hooks\/|\/use[A-Z-][^/]*$/.test(path);
const withoutExtension = (path: string) => path.replace(/(\.test)?\.tsx?$/, "");

test("every hook has a test file next to it", () => {
	const tested = new Set(files.filter(isTest).map(withoutExtension));
	const untested = files
		.filter(isHook)
		.filter((path) => !tested.has(withoutExtension(path)));

	expect(untested, "Hooks without a test (see docs/testing.md)").toEqual([]);
});
