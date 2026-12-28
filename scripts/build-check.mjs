// Builds the app and fails if the build had to change the route tree.
// Compares file content instead of using git, so uncommitted work is fine.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const routeTree = new URL("../src/routeTree.gen.ts", import.meta.url);
const before = readFileSync(routeTree, "utf8");

const build = spawnSync("npm run build", { shell: true, stdio: "inherit" });
if (build.status !== 0) process.exit(build.status ?? 1);

if (readFileSync(routeTree, "utf8") !== before) {
	console.error(
		"\nsrc/routeTree.gen.ts was out of date. The build has updated it: commit the new version and run this again.",
	);
	process.exit(1);
}
