# herdr-catch

Preview files from terminal links without leaving Herdr. The mod currently opens local Markdown files in a tab or a split pane on the right.

![herdr-catch rendering Markdown beside the terminal in Herdr](preview.png)

## What you see

A single-line file path appears above the rendered Markdown. The document fills the rest of the pane, scrolls vertically, and supports text selection. It uses Herdr’s theme and shows a status message while loading or if the file cannot be read.

## How it behaves

Cmd-click a recognized local `.md` path in a Herdr terminal on macOS. Use Ctrl-click on other platforms. The preview opens in a tab named after the file by default. If **Settings → Look → Open Markdown links in** is set to **Split right**, the preview opens alongside the source pane. A source without a pane opens a tab.

## Built from

- `mods/herdr-catch/mod.json` registers a case-insensitive `.md` file link handler. Enable `herdr-catch` in the active layout’s `link_handlers` and append the choice to the end of `options` as shown in the [README](README.md).
- `link.js` reads the choice through `layoutOptions()` and calls `tab.new` or `pane.split`. It passes the resolved path as the preview’s `props.path`.
- `main.js` reads the local file with `readTextFile()` and renders it with Herdr’s native `TextView.markdown`, with raw HTML disabled. The mod requires Herdr Desktop and runs without external programs or network requests.

## Watch out

Read the preview path through Herdr’s `props()` API. Files must be UTF-8 and fit within the 1 MiB read limit. Herdr must recognize and resolve the path before the mod can open it. If a link has no resolved local path, pass the click back to Herdr. The preview starts at the beginning of the file even if the link includes a line number.

## Done when

- A recognized local Markdown path opens a tab with formatted Markdown and the file’s name in the tab label.
- Switching to **Split right** opens the next preview beside the source pane.
- Links without a resolved local path pass through to Herdr’s normal handling.
