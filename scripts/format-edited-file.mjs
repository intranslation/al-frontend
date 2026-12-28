// Claude Code hook: formats the file that was just edited.
// Lint fixes stay off, because they could remove an import that the next edit uses.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { isAbsolute, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const biome = fileURLToPath(
	new URL("../node_modules/@biomejs/biome/bin/biome", import.meta.url),
);

const file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path;
const path = file && relative(root, file);

if (path && !path.startsWith("..") && !isAbsolute(path)) {
	// The result is ignored on purpose: a half-finished edit may not parse yet,
	// and `npm run check` reports whatever is still wrong.
	spawnSync(
		process.execPath,
		[
			biome,
			"check",
			"--write",
			"--linter-enabled=false",
			"--no-errors-on-unmatched",
			path,
		],
		{ cwd: root, stdio: "ignore" },
	);
}
