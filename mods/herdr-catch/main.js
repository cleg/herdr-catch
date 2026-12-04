import { View, div } from "gpui-kit";
import { TextView, v_flex } from "gpui-base";
import { checking, props, readTextFile, theme } from "herdr";

export default class MarkdownPreview extends View {
  init(_viewProps, cx) {
    this.path = props()?.path;
    this.markdown = null;
    this.status = "Cmd-click a Markdown file in a terminal.";

    if (checking()) {
      this.markdown = "# Markdown preview\n\nA **native** preview.";
      return;
    }
    if (!this.path) return;

    this.status = "Loading…";
    cx.spawn(async (cx) => {
      try {
        this.markdown = await readTextFile(this.path);
        this.status = "File not found.";
      } catch (error) {
        this.status = `Cannot read file. ${error.message ?? error}`;
      }
      cx.notify();
    });
  }

  render() {
    const t = theme();

    const content = this.markdown === null
      ? div().text_color(t.muted).child(this.status)
      : TextView.markdown("markdown-preview", this.markdown).raw_html(false).selectable(true);

    return v_flex().size_full().min_h(0).bg(t.background).text_color(t.foreground)
      .when(Boolean(this.path), (el) => el.child(div().flex_none().px(16).py(8)
        .border_b(1).border_color(t.border).text_color(t.muted).truncate().child(this.path)))
      .child(div().flex_1().min_h(0).relative()
        .child(div().id("markdown-scroll").absolute().inset_0().overflow_y_scroll().p(16)
          .child(content)));
  }

}
