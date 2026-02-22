interface ReactElement {
  type: string ;
  props: {
    children?: ReactElement[];      // 子元素数组
    [key: string]: any;          // 其他属性
  };
  key?: string | null;           // 用于 Diff 算法的唯一标识
}


const MiniReact = {
  createElement(type: string, props: any, ...children: any[]) {
    return {
      type,
      props: {
        ...props,
        children: children.map(child =>
          typeof child === "object" ? child : this.createTextElement(child)
        ),
      },
    };
  },

  createTextElement(text: string) {
    return {
      type: "TEXT_ELEMENT",
      props: {
        nodeValue: text,
        children: [],
      },
    };
  },

  render(element: ReactElement, container: HTMLElement) {
    const isText = element.type == "TEXT_ELEMENT" 
    const dom = isText ? document.createTextNode(element.props.nodeValue) : document.createElement(element.type as string);

    Object.keys(element.props).filter(key => key !== "children").forEach(key => {
      (dom as any)[key] = element.props[key];
    });

    if (!isText && element.props.children) {
      element.props.children.forEach((child: ReactElement) => this.render(child, dom as HTMLElement));
    }
    container.appendChild(dom);
  }
};

export default MiniReact;
