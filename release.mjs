/**
 * Bumps the version, commits and tags it.
 *
 * Usage: `bun run release patch` (or `minor`, `major`)
 *
 * `bun pm version` can't do the commit and tag itself: it always tags as
 * `v1.2.3`, while Obsidian needs the tag to equal the manifest version.
 */

import { $ } from "bun";

const increment = process.argv[2];

if (!["patch", "minor", "major"].includes(increment)) {
	console.error("Usage: bun run release <patch|minor|major>");
	process.exit(1);
}

if ((await $`git status --porcelain`.text()).trim()) {
	console.error("Commit or stash your changes first.");
	process.exit(1);
}

// Also runs the `version` script, which updates manifest.json and versions.json
await $`bun pm version ${increment} --no-git-tag-version`.quiet();

const { version } = await Bun.file("package.json").json();
const manifest = await Bun.file("manifest.json").json();

if (manifest.version !== version) {
	console.error(`manifest.json is at ${manifest.version}, expected ${version}.`);
	process.exit(1);
}

await $`git add package.json manifest.json versions.json`;
await $`git commit --quiet -m ${version}`;
// Annotated, so `git push --follow-tags` pushes it
await $`git tag -a ${version} -m ${version}`;

console.log(`${version} is committed and tagged. Next: git push --follow-tags`);
