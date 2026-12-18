# better-web

Per-website UserCSS & UserScript redesigns packaged for [FireMonkey](https://github.com/erosman/firemonkey).

## Structure

```
sites/
  bazos.cz/
    bazos.user.css   # Borderless light/dark styles (@run-at document-start)
    bazos.user.js    # Side-Peek inspector, Floating Command Island, hover photo scrub, seen memory, theme/layout sync
dist/
  firemonkey-backup.json   # Combined FireMonkey import bundle (all sites)
build.mjs                  # Regenerates dist/firemonkey-backup.json
```

## Build

```bash
node build.mjs
```

## Install in FireMonkey (Firefox / Zen)

- **All sites at once (JSON):** FireMonkey **Options → Import** → select `dist/firemonkey-backup.json` → click **Save** (then toggle or reload browser once so scripts register).
- **Single site (instant live apply):** FireMonkey **Scripts → Import** → select `sites/<site>/*.user.css` and `sites/<site>/*.user.js`.
