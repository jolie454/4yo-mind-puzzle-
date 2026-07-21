(function initForestItemRenderer(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Dom } = ForestAdventure;

  function makeSvg(markup, className) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", className || "forest-item__art");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.innerHTML = markup;

    return svg;
  }

  function getItem(itemId, visualItems) {
    return (
      visualItems?.[itemId] ||
      ForestAdventure.Data.ForestItems?.visualItems?.[itemId] ||
      {
        label: itemId,
        family: "circle",
        color: "#fff4df",
        accent: "#c7825d",
      }
    );
  }

  function itemMarkup(item) {
    const color = item.color;
    const accent = item.accent;

    switch (item.family) {
      case "apple":
        return `
          <path d="M51 28c-9-7-20-4-27 6-12 18-2 47 25 50 29-3 39-32 25-50-7-9-16-12-23-6Z" fill="${color}" stroke="#634646" stroke-width="4" stroke-linejoin="round"/>
          <path d="M50 28c-1-9 3-15 11-18" fill="none" stroke="#634646" stroke-width="5" stroke-linecap="round"/>
          <path d="M58 20c10-8 21-6 25 3-11 5-19 5-25-3Z" fill="${accent}" stroke="#4d6f4b" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="39" cy="42" r="6" fill="#fff3de" opacity=".58"/>
        `;
      case "carrot":
        return `
          <path d="M48 29c-14 11-17 34-8 58 22-12 36-31 31-55-8-5-16-6-23-3Z" fill="${color}" stroke="#68442e" stroke-width="4" stroke-linejoin="round"/>
          <path d="M48 30c-10-14-2-22 10-14M54 31c3-16 17-18 21-6M51 32c-13-4-20 1-21 11" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
          <path d="M46 48h16M43 62h13M48 75h10" stroke="#bd6d35" stroke-width="4" stroke-linecap="round"/>
        `;
      case "berry":
        return `
          <path d="M46 29c4-10 13-13 23-10-8 4-12 9-14 17" fill="${accent}" stroke="#4d6f4b" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="39" cy="52" r="18" fill="${color}" stroke="#5f5145" stroke-width="4"/>
          <circle cx="61" cy="52" r="18" fill="${color}" stroke="#5f5145" stroke-width="4"/>
          <circle cx="50" cy="72" r="18" fill="${color}" stroke="#5f5145" stroke-width="4"/>
          <circle cx="35" cy="45" r="4" fill="#fff7ec" opacity=".72"/>
        `;
      case "mushroom":
        return `
          <path d="M18 54c2-22 19-35 34-35s31 13 34 35c-14 8-53 8-68 0Z" fill="${color}" stroke="#5f5145" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="36" cy="40" r="6" fill="${accent}"/>
          <circle cx="55" cy="31" r="5" fill="${accent}"/>
          <circle cx="66" cy="47" r="6" fill="${accent}"/>
          <path d="M42 53h21l6 30c-12 7-25 7-34 0l7-30Z" fill="#fff3de" stroke="#5f5145" stroke-width="4" stroke-linejoin="round"/>
        `;
      case "leaf":
        return `
          <path d="M18 58c22-34 55-39 66-35 3 25-22 56-62 52 15-10 30-25 41-42-15 15-32 27-45 25Z" fill="${color}" stroke="#4d6f4b" stroke-width="4" stroke-linejoin="round"/>
          <path d="M22 75c14-18 30-31 49-45" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
        `;
      case "flower":
        return `
          <ellipse cx="50" cy="25" rx="13" ry="20" fill="${color}" stroke="#684e59" stroke-width="3"/>
          <ellipse cx="50" cy="75" rx="13" ry="20" fill="${color}" stroke="#684e59" stroke-width="3"/>
          <ellipse cx="25" cy="50" rx="20" ry="13" fill="${color}" stroke="#684e59" stroke-width="3"/>
          <ellipse cx="75" cy="50" rx="20" ry="13" fill="${color}" stroke="#684e59" stroke-width="3"/>
          <circle cx="50" cy="50" r="15" fill="${accent}" stroke="#684e59" stroke-width="3"/>
        `;
      case "acorn":
        return `
          <path d="M24 36c10-17 43-18 54 0v16H24V36Z" fill="${accent}" stroke="#5b4631" stroke-width="4" stroke-linejoin="round"/>
          <path d="M33 48h34c6 11 3 30-17 38-20-8-23-27-17-38Z" fill="${color}" stroke="#5b4631" stroke-width="4" stroke-linejoin="round"/>
          <path d="M47 22c7 0 11 6 10 14" fill="none" stroke="#5b4631" stroke-width="5" stroke-linecap="round"/>
          <path d="M31 41h38" fill="none" stroke="#745638" stroke-width="4" stroke-linecap="round"/>
        `;
      case "pinecone":
        return `
          <ellipse cx="50" cy="54" rx="24" ry="34" fill="${color}" stroke="#5f432e" stroke-width="4"/>
          <path d="M34 36c10 7 21 7 32 0M29 50c13 9 29 9 42 0M31 64c12 8 26 8 38 0M38 77c8 5 16 5 24 0" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
          <path d="M50 18c8 4 10 10 7 18" fill="none" stroke="#5f432e" stroke-width="5" stroke-linecap="round"/>
        `;
      case "chestnut":
        return `
          <path d="M26 53c0-22 18-36 31-36 12 8 23 21 23 37 0 21-15 33-29 33S26 74 26 53Z" fill="${color}" stroke="#5b3d2b" stroke-width="4"/>
          <path d="M31 62c11 9 28 13 45 1-4 16-15 24-27 24-10 0-17-9-18-25Z" fill="${accent}" opacity=".95"/>
          <path d="M45 26c2 7 8 10 17 10" fill="none" stroke="#f4eadb" stroke-width="4" stroke-linecap="round"/>
        `;
      case "butterfly":
        return `
          <ellipse cx="34" cy="42" rx="18" ry="25" fill="${color}" stroke="#65506a" stroke-width="4" transform="rotate(-22 34 42)"/>
          <ellipse cx="66" cy="42" rx="18" ry="25" fill="${accent}" stroke="#65506a" stroke-width="4" transform="rotate(22 66 42)"/>
          <ellipse cx="38" cy="67" rx="14" ry="18" fill="${accent}" stroke="#65506a" stroke-width="4" transform="rotate(20 38 67)"/>
          <ellipse cx="62" cy="67" rx="14" ry="18" fill="${color}" stroke="#65506a" stroke-width="4" transform="rotate(-20 62 67)"/>
          <path d="M50 30v45" stroke="#584456" stroke-width="6" stroke-linecap="round"/>
          <path d="M46 28c-8-10-16-8-17-1M54 28c8-10 16-8 17-1" fill="none" stroke="#584456" stroke-width="4" stroke-linecap="round"/>
        `;
      case "ladybug":
        return `
          <ellipse cx="50" cy="56" rx="29" ry="32" fill="${color}" stroke="#3f3832" stroke-width="4"/>
          <path d="M50 28v58" stroke="#3f3832" stroke-width="4" stroke-linecap="round"/>
          <circle cx="38" cy="49" r="5" fill="${accent}"/>
          <circle cx="63" cy="48" r="5" fill="${accent}"/>
          <circle cx="40" cy="68" r="5" fill="${accent}"/>
          <circle cx="61" cy="69" r="5" fill="${accent}"/>
          <path d="M33 30c2-12 13-14 17-3 4-11 15-9 17 3" fill="none" stroke="#3f3832" stroke-width="4" stroke-linecap="round"/>
        `;
      case "bee":
        return `
          <ellipse cx="35" cy="39" rx="18" ry="12" fill="#fff9ef" stroke="#6d6c74" stroke-width="3" opacity=".82" transform="rotate(-24 35 39)"/>
          <ellipse cx="65" cy="39" rx="18" ry="12" fill="#fff9ef" stroke="#6d6c74" stroke-width="3" opacity=".82" transform="rotate(24 65 39)"/>
          <ellipse cx="50" cy="58" rx="28" ry="22" fill="${color}" stroke="#3f3832" stroke-width="4"/>
          <path d="M36 44c6 8 6 20 0 28M50 37c6 10 6 31 0 42M65 44c-6 8-6 20 0 28" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
          <path d="M76 56l11 4-11 4" fill="#3f3832"/>
        `;
      case "shell":
        return `
          <path d="M20 76c6-31 22-50 30-50s24 19 30 50H20Z" fill="${color}" stroke="#7b5a52" stroke-width="4" stroke-linejoin="round"/>
          <path d="M50 27v49M35 40c7 10 10 22 10 36M65 40c-7 10-10 22-10 36M25 62c12 3 38 3 50 0" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
        `;
      case "pebble":
        return `
          <path d="M22 58c0-21 24-37 47-28 22 8 20 38 5 49-18 13-52 2-52-21Z" fill="${color}" stroke="${accent}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M38 43c9-5 21-6 31 0" fill="none" stroke="#f4eadb" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        `;
      case "star":
        return `
          <path d="M50 13 60 39l27 2-21 17 7 27-23-15-23 15 7-27-21-17 27-2 10-26Z" fill="${color}" stroke="${accent}" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="42" cy="48" r="4" fill="#fff5d2" opacity=".76"/>
        `;
      case "ball":
        return `
          <circle cx="50" cy="50" r="34" fill="${color}" stroke="#4b7180" stroke-width="4"/>
          <path d="M18 52c18 2 34-7 45-28M36 82c-2-20 8-38 30-53M67 78c-9-18-25-28-49-27" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
        `;
      case "bone":
        return `
          <path d="M31 32c-7-8-21 1-15 12-11 2-9 18 2 20 1 12 18 12 21 1l22-22c11 3 21-13 10-20 4-11-12-17-19-7-8-4-19 6-14 16L16 54" fill="${color}" stroke="${accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        `;
      case "honey":
        return `
          <path d="M28 36h44l-5 45H33L28 36Z" fill="#fff4df" stroke="#725137" stroke-width="4" stroke-linejoin="round"/>
          <path d="M25 34h50v14H25V34Z" fill="${accent}" stroke="#725137" stroke-width="4" stroke-linejoin="round"/>
          <path d="M35 48c2 10 8 8 9 0 2 11 10 10 12 0 2 9 8 10 10 1v23H35V48Z" fill="${color}"/>
          <path d="M43 27c3-10 11-12 18-5" fill="none" stroke="#725137" stroke-width="5" stroke-linecap="round"/>
        `;
      case "paw":
        return `
          <ellipse cx="50" cy="63" rx="24" ry="22" fill="${color}" stroke="${accent}" stroke-width="4"/>
          <circle cx="29" cy="37" r="10" fill="${color}" stroke="${accent}" stroke-width="4"/>
          <circle cx="46" cy="28" r="10" fill="${color}" stroke="${accent}" stroke-width="4"/>
          <circle cx="64" cy="30" r="10" fill="${color}" stroke="${accent}" stroke-width="4"/>
          <circle cx="77" cy="44" r="10" fill="${color}" stroke="${accent}" stroke-width="4"/>
        `;
      default:
        return `
          <circle cx="50" cy="50" r="34" fill="${color}" stroke="${accent}" stroke-width="4"/>
        `;
    }
  }

  function art(itemId, options) {
    const config = {
      className: "forest-item__art",
      visualItems: null,
    };
    Object.assign(config, options || {});

    return makeSvg(itemMarkup(getItem(itemId, config.visualItems)), config.className);
  }

  function tile(itemId, options) {
    const config = {
      className: "",
      isButton: false,
      onClick: null,
      visualItems: null,
    };
    Object.assign(config, options || {});

    const item = getItem(itemId, config.visualItems);
    const tagName = config.isButton ? "button" : "div";

    return Dom.el(
      tagName,
      {
        className: `forest-item ${config.className}`.trim(),
        attrs: {
          type: config.isButton ? "button" : null,
          "aria-label": item.label,
          "data-item": itemId,
        },
        on: config.isButton
          ? {
              click: config.onClick,
            }
          : null,
      },
      [
        art(itemId, {
          visualItems: config.visualItems,
        }),
        Dom.el("span", { className: "sr-only", text: item.label }),
      ],
    );
  }

  ForestAdventure.ForestItems = {
    art,
    getItem,
    itemMarkup,
    tile,
  };
})(window);
