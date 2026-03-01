interface VNode {
  tag: string;
  text?: string;
  chlidren?: VNode[];
}

class DOM implements DOM {
  constructor() {}
  private createElement(el: string) {
    return document.createElement(el);
  }
  private setText(el: Element, text: string | null) {
    return (el.textContent = text);
  }
  protected render(ele: VNode) {
    const el = this.createElement(ele.tag);

    this.setText(el, ele.text ?? null);

    if (ele.chlidren || Array.isArray(ele.chlidren)) {
      ele.chlidren.forEach((item) => {
        el.appendChild(this.render(item));
      });
    }
    return el;
  }
}

class VueCls extends DOM {
  private root: HTMLElement;
  constructor(root: HTMLElement | string) {
    super();
    this.root =
      typeof root === "string"
        ? (document.querySelector(root) as HTMLElement)
        : root;
  }
  init() {
    const VNodes: VNode = {
      tag: "section",
      text: "HELLO",
      chlidren: [
        {
          tag: "p",
          text: "我是skydog221",
        },
        {
          tag: "p",
          text: "你好啊！",
          chlidren: [
            {
              tag: "p",
              text: "感谢小满zs的教程！",
            },
          ],
        },
      ],
    };
    const _root = this.root?.appendChild(this.render(VNodes));
    console.log(_root);
    document.body?.append(_root);
  }
}
const vue = new VueCls("#root");
vue.init();
