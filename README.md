# herdr-catch

Preview files from terminal links without leaving Herdr. herdr-catch currently supports local Markdown files. Cmd-click a recognized path to an `.md` file to open it in a new tab or a split pane on the right. Use Ctrl-click on other platforms. The `.md` extension is matched case-insensitively.

In **Settings → Look → Open Markdown links in**, choose **New tab** or **Split right**. Herdr saves the choice for the current layout. **New tab** is the default. If the source terminal has no pane to split, the preview opens in a tab.

![Herdr terminal on the left and the rendered README in a split pane on the right](preview.png)

## How it works

- `mod.json` registers a `kind: "file"` rule for `.md` links. Herdr detects the link under the cursor and passes it to `handleLink({ link, source })`. The public link handler API is available starting with Herdr Desktop 0.1.17.
- `link.js` takes the resolved `link.path` and calls `tab.new` in the source terminal’s space or `pane.split` beside its pane. Returning `"handled"` consumes the click. If the path is missing, `"pass"` lets Herdr continue handling it.
- `main.js` gets the path from Herdr’s `props()`, reads the file with `readTextFile`, and renders it with GPUI’s native `TextView.markdown`. The preview supports scrolling and text selection. Herdr Desktop is the only dependency.

## Limitations

Herdr can resolve absolute paths, relative paths with a directory component (`./notes.md`, `docs/notes.md`), and recognized local `file://` URIs. A bare filename such as `notes.md` is skipped. The preview supports UTF-8 files up to 1 MiB. For links with a line number (`./notes.md:12`), the preview still starts at the beginning of the file.

For remote terminals, Herdr passes `link.path: null`. Supporting remote files would require resolving the path on `source.machine` and reading it with `readTextFile(path, { on })`. Additional formats can use separate rules in `mod.json` and their own renderers where needed.

## Installation

1. Copy the repository’s `mods/herdr-catch/` folder into `~/.config/herdr-app/mods/`.
2. If you’re using a built-in layout, clone it with `layout.clone` and switch to the copy. Herdr adds newly discovered mods to the active custom layout. To enable the mod manually, add `"herdr-catch"` to the top-level `link_handlers` array in the layout JSON.
3. Append this entry to the end of the layout’s top-level `options` object. Herdr displays the options in file order, so **Open Markdown links in** appears at the bottom of the list in **Settings → Look**.

   ```json
   "herdr_catch_open_in": {
     "kind": "choice",
     "label": "Open Markdown links in",
     "default": "tab",
     "choices": [
       { "value": "tab", "label": "New tab" },
       { "value": "split", "label": "Split right" }
     ]
   }
   ```

4. Print the absolute path to this README in the terminal and Cmd-click it (Ctrl-click on other platforms). The file opens in a `README.md` tab or a split pane, depending on your setting.

## References

- [Herdr terminal link handlers](https://github.com/herdrdev/herdr-app/blob/5878172fc3ce423b9a24140d667a6c0a86eb33f5/defaults/AGENTS.md#terminal-link-handlers)
- [Herdr module API](https://github.com/herdrdev/herdr-app/blob/5878172fc3ce423b9a24140d667a6c0a86eb33f5/defaults/herdr.d.ts)
- [`tab.new` command](https://github.com/herdrdev/herdr-app/blob/5878172fc3ce423b9a24140d667a6c0a86eb33f5/docs/commands.md#tabnew)
