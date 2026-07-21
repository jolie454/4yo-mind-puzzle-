(function initDom(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});

  function appendChildren(parent, children) {
    const normalized = Array.isArray(children) ? children : [children];

    normalized.forEach((child) => {
      if (child === null || child === undefined || child === false) {
        return;
      }

      if (Array.isArray(child)) {
        appendChildren(parent, child);
        return;
      }

      if (child instanceof Node) {
        parent.appendChild(child);
        return;
      }

      parent.appendChild(document.createTextNode(String(child)));
    });
  }

  function setAttributes(node, attrs) {
    Object.entries(attrs || {}).forEach(([name, value]) => {
      if (value === false || value === null || value === undefined) {
        return;
      }

      if (value === true) {
        node.setAttribute(name, "");
        return;
      }

      node.setAttribute(name, String(value));
    });
  }

  function setStyles(node, styles) {
    Object.entries(styles || {}).forEach(([name, value]) => {
      if (value === null || value === undefined) {
        return;
      }

      if (name.startsWith("--")) {
        node.style.setProperty(name, String(value));
        return;
      }

      node.style[name] = value;
    });
  }

  function el(tagName, options, children) {
    const node = document.createElement(tagName);
    const config = options || {};

    if (config.className) {
      node.className = config.className;
    }

    if (Array.isArray(config.classes)) {
      node.classList.add(...config.classes.filter(Boolean));
    }

    if (config.text !== undefined) {
      node.textContent = String(config.text);
    }

    if (config.html !== undefined) {
      node.innerHTML = String(config.html);
    }

    if (config.role) {
      node.setAttribute("role", config.role);
    }

    setAttributes(node, config.attrs);
    setAttributes(
      node,
      Object.fromEntries(
        Object.entries(config.aria || {}).map(([name, value]) => [
          `aria-${name}`,
          value,
        ]),
      ),
    );

    Object.entries(config.dataset || {}).forEach(([name, value]) => {
      if (value !== undefined && value !== null) {
        node.dataset[name] = String(value);
      }
    });

    setStyles(node, config.style);

    Object.entries(config.on || {}).forEach(([eventName, handler]) => {
      node.addEventListener(eventName, handler);
    });

    if (children !== undefined) {
      appendChildren(node, children);
    }

    return node;
  }

  function clear(node) {
    node.replaceChildren();
  }

  ForestAdventure.Dom = {
    appendChildren,
    clear,
    el,
    setStyles,
  };
})(window);
