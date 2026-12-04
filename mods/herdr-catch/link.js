import { layoutOptions, run } from "herdr";

export function handleLink({ link, source }) {
  if (link.kind !== "file" || !link.path) {
    return "pass";
  }

  const preview = { mod: "herdr-catch", props: { path: link.path } };
  if (layoutOptions().herdr_catch_open_in === "split" && source.pane) {
    run("pane.split", { ...preview, pane: source.pane, direction: "right" });
  } else {
    run("tab.new", {
      ...preview,
      name: link.path.split("/").pop(),
      ...(source.space ? { space: source.space } : {}),
    });
  }
  return "handled";
}
