# CLAUDE.md

## What this is

`claude-dusk-theme`: a Claude desktop app look (plugin `dusk-bloom`) based on the dusk phase of
[circadian-ui](https://circadian.shiftbloom.studio): plum surfaces, warm cream text, orange accent, a rose-to-plum
sky with faint stars and frosted glass panels. It is both a plugin and its own single-plugin marketplace.
MIT licensed. The look draws in the desktop app only; terminal and editors are unaffected.

## Stack

No build step and no `package.json`. One TSX hook module that the host app loads directly, plus plain JSON manifests.

## Layout

- `.claude-plugin/marketplace.json` marketplace manifest (owner, one plugin `dusk-bloom`, `source: ./`)
- `.claude-plugin/plugin.json` plugin name, version, description
- `hooks/hooks.json` lists the modules to load (`./register.tsx`)
- `hooks/register.tsx` the whole theme: palette passed to `makeColors`, the `SKY` SVG, the `LOOK` panel glass settings, the `register` hook
- `hooks/make-colors.js` + `make-colors.d.ts` generated helper copied from the host's design system; do not edit
- `tsconfig.json` extends `./.claude-plugin/types/tsconfig.json` (type definitions provided by the host environment, not committed here)
- `docs/screenshot.png` README image

## Commands

None are defined (no scripts, no tests). To try a change, install the plugin locally as described in `README.md`
(`claude plugin install dusk-bloom --marketplace shiftbloom-studio/claude-dusk-theme`, or add the marketplace from a
local path) and start a new local session; the look applies when a session starts.

## Conventions

- Conventional Commits; squash merge; English for code, docs and PRs.
- Bump `version` in `.claude-plugin/plugin.json` for user-visible changes.
- Keep palette values aligned with circadian-ui's dusk tokens.
- Keep README "Customize" in sync with `hooks/register.tsx` (it points at `makeColors`, `SKY`, `LOOK`).

## Gotchas

- Never hand-edit `hooks/make-colors.js`: it carries source/body SHA-256 headers and is regenerated upstream.
- `makeColors` throws on colors it cannot use and returns `problems`; check those after palette edits.
- Stars must stay still under reduced motion; the sky is deliberately a still SVG (see comments in `register.tsx`).
- The sky only shows once a session runs; the new-session screen, unopened old chats and cloud sessions keep the app's look.
