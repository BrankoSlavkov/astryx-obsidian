# Astryx for Obsidian: agent notes

Theme name `Astryx`. All styles are in `theme.css`. Dark only, Obsidian 1.16+.

## Maintaining

- The palette comes from the Zed theme (`themes/astryx.json` in https://github.com/BrankoSlavkov/astryx). Change it there first, then mirror it here. Comments in `theme.css` name the Zed key behind each colour.
- Override Obsidian's CSS variables where one exists. Add selectors only when one variable covers several token types. No `!important`, no remote assets.
- Keep everything under `.theme-dark`, so light mode stays Obsidian's default.
- The accent is set as `--accent-h/s/l` so a user's custom accent still works. Don't hardcode the pink for interface elements.
- Tooling runs on Bun, not Node: `bun install` first, then `bun run lint` before committing.
- To test, symlink this repo to `<test vault>/.obsidian/themes/Astryx`. Obsidian doesn't notice edits through a symlink: switch to another theme and back, or restart.

## Releasing

1. Commit everything, then run `bun run release patch` (or `minor`). Don't use `bun pm version` directly: it tags with a `v` prefix. The script updates `package.json`, `manifest.json` and `versions.json`, commits, and tags without a `v` prefix. The tag must equal the manifest version.
2. `git push --follow-tags`. The release workflow creates a **draft** release with `manifest.json` and `theme.css`.
3. Publish the draft on GitHub.
