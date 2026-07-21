(function initCharacterComponent(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Dom } = ForestAdventure;

  const characters = {
    rabbit: {
      name: "兔子",
      readyLine: "兔子跳一跳，准备出发。",
    },
    bear: {
      name: "小熊",
      readyLine: "小熊点点头，一起去森林。",
    },
    dog: {
      name: "小狗",
      readyLine: "小狗摇摇尾巴，闻到冒险的味道。",
    },
    squirrel: {
      name: "松鼠",
      readyLine: "松鼠抱着果子，想到了好办法。",
    },
  };

  const art = {
    rabbit: `
      <g class="character-art__ears">
        <ellipse cx="42" cy="26" rx="12" ry="28" fill="#f8eadf" stroke="#7b6656" stroke-width="3" transform="rotate(-12 42 26)"/>
        <ellipse cx="72" cy="25" rx="12" ry="29" fill="#f8eadf" stroke="#7b6656" stroke-width="3" transform="rotate(10 72 25)"/>
        <ellipse cx="43" cy="28" rx="5" ry="18" fill="#ed9ca9"/>
        <ellipse cx="71" cy="27" rx="5" ry="18" fill="#ed9ca9"/>
      </g>
      <ellipse cx="58" cy="88" rx="28" ry="22" fill="#f5dfd3" stroke="#7b6656" stroke-width="3"/>
      <circle cx="58" cy="58" r="34" fill="#fff6ec" stroke="#7b6656" stroke-width="3"/>
      <circle cx="45" cy="56" r="4" fill="#3f3832"/>
      <circle cx="71" cy="56" r="4" fill="#3f3832"/>
      <circle cx="42" cy="66" r="6" fill="#f3a7ad" opacity=".62"/>
      <circle cx="75" cy="66" r="6" fill="#f3a7ad" opacity=".62"/>
      <path class="character-art__mouth" d="M54 68c2 5 7 5 9 0" fill="none" stroke="#3f3832" stroke-width="3" stroke-linecap="round"/>
      <path class="character-art__arm character-art__arm--left" d="M34 86c-8 4-12 10-11 17" fill="none" stroke="#7b6656" stroke-width="5" stroke-linecap="round"/>
      <path class="character-art__arm character-art__arm--right" d="M82 86c8 4 12 10 11 17" fill="none" stroke="#7b6656" stroke-width="5" stroke-linecap="round"/>
    `,
    bear: `
      <circle cx="36" cy="38" r="15" fill="#c98d5e" stroke="#6f543c" stroke-width="3"/>
      <circle cx="82" cy="38" r="15" fill="#c98d5e" stroke="#6f543c" stroke-width="3"/>
      <ellipse cx="60" cy="88" rx="34" ry="24" fill="#c98d5e" stroke="#6f543c" stroke-width="3"/>
      <circle cx="60" cy="57" r="36" fill="#dba46d" stroke="#6f543c" stroke-width="3"/>
      <ellipse cx="60" cy="67" rx="18" ry="14" fill="#f3d2a6"/>
      <circle cx="47" cy="55" r="4" fill="#332c26"/>
      <circle cx="73" cy="55" r="4" fill="#332c26"/>
      <ellipse cx="60" cy="64" rx="5" ry="4" fill="#332c26"/>
      <path class="character-art__mouth" d="M54 72c4 5 9 5 13 0" fill="none" stroke="#332c26" stroke-width="3" stroke-linecap="round"/>
      <path class="character-art__arm character-art__arm--left" d="M31 86c-9 4-12 10-9 17" fill="none" stroke="#6f543c" stroke-width="6" stroke-linecap="round"/>
      <path class="character-art__arm character-art__arm--right" d="M89 84c9 4 14 10 12 18" fill="none" stroke="#6f543c" stroke-width="6" stroke-linecap="round"/>
    `,
    dog: `
      <path d="M37 34c-17 7-23 26-14 42 18-1 27-19 20-38Z" fill="#b98558" stroke="#5f4734" stroke-width="3"/>
      <path d="M82 34c17 7 23 26 14 42-18-1-27-19-20-38Z" fill="#8f6244" stroke="#5f4734" stroke-width="3"/>
      <ellipse cx="60" cy="89" rx="32" ry="22" fill="#e7c28a" stroke="#5f4734" stroke-width="3"/>
      <circle cx="60" cy="58" r="34" fill="#f5ddad" stroke="#5f4734" stroke-width="3"/>
      <path d="M60 24c15 6 22 17 21 33-11-1-21-7-29-18Z" fill="#fff4df" opacity=".75"/>
      <circle cx="47" cy="56" r="4" fill="#342b24"/>
      <circle cx="73" cy="56" r="4" fill="#342b24"/>
      <ellipse cx="60" cy="65" rx="7" ry="5" fill="#342b24"/>
      <path class="character-art__mouth" d="M53 73c5 6 10 6 15 0" fill="none" stroke="#342b24" stroke-width="3" stroke-linecap="round"/>
      <path class="character-art__tongue" d="M60 74c0 8 8 8 8 0" fill="#e98b91"/>
      <path class="character-art__tail" d="M88 89c16-2 18-16 8-20" fill="none" stroke="#8f6244" stroke-width="8" stroke-linecap="round"/>
    `,
    squirrel: `
      <path class="character-art__tail" d="M84 90c30-14 19-58-8-49 19 10 14 32-3 35 17 3 21 13 11 14Z" fill="#d78349" stroke="#75472f" stroke-width="3"/>
      <ellipse cx="54" cy="89" rx="28" ry="22" fill="#d78349" stroke="#75472f" stroke-width="3"/>
      <circle cx="35" cy="36" r="10" fill="#d78349" stroke="#75472f" stroke-width="3"/>
      <circle cx="70" cy="36" r="10" fill="#d78349" stroke="#75472f" stroke-width="3"/>
      <circle cx="53" cy="58" r="32" fill="#e99c62" stroke="#75472f" stroke-width="3"/>
      <ellipse cx="53" cy="72" rx="17" ry="13" fill="#ffd6a6"/>
      <circle cx="42" cy="57" r="4" fill="#33271f"/>
      <circle cx="65" cy="57" r="4" fill="#33271f"/>
      <path class="character-art__mouth" d="M50 68c3 3 6 3 9 0" fill="none" stroke="#33271f" stroke-width="3" stroke-linecap="round"/>
      <g class="character-art__prop">
        <ellipse cx="55" cy="87" rx="10" ry="13" fill="#9a6a3a" stroke="#5d3d24" stroke-width="2"/>
        <path d="M47 78c5-6 13-6 17 0" fill="#c5965a" stroke="#5d3d24" stroke-width="2"/>
      </g>
      <path class="character-art__arm character-art__arm--left" d="M35 80c5 5 10 7 15 7" fill="none" stroke="#75472f" stroke-width="5" stroke-linecap="round"/>
      <path class="character-art__arm character-art__arm--right" d="M72 80c-4 5-8 7-13 7" fill="none" stroke="#75472f" stroke-width="5" stroke-linecap="round"/>
    `,
  };

  function createSvg(content, className) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("viewBox", "0 0 120 120");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.innerHTML = content;

    return svg;
  }

  function characterArt(characterId) {
    return createSvg(
      art[characterId] || art.rabbit,
      `character-art character-art--${characterId}`,
    );
  }

  function characterToken(options) {
    const config = {
      id: "rabbit",
      mood: "happy",
      size: "large",
    };
    Object.assign(config, options || {});

    const character = characters[config.id] || characters.rabbit;

    return Dom.el(
      "div",
      {
        className: `character-token character-token--${config.size}`,
        attrs: {
          "aria-label": `${character.name}，${config.mood}`,
        },
        dataset: {
          character: config.id,
          mood: config.mood,
        },
      },
      characterArt(config.id),
    );
  }

  function characterButton(options) {
    const config = {
      id: "rabbit",
      mood: "happy",
      action: "hop",
      label: "",
      onClick: null,
    };
    Object.assign(config, options || {});

    const character = characters[config.id] || characters.rabbit;

    return Dom.el(
      "button",
      {
        className: `storybook-character storybook-character--${config.id}`,
        attrs: {
          type: "button",
          "aria-label": `${character.name}，点一点`,
          title: character.name,
        },
        dataset: {
          action: config.action,
          character: config.id,
        },
        on: {
          click(event) {
            config.onClick?.(event, character);
          },
        },
      },
      [
        characterToken({
          id: config.id,
          mood: config.mood,
          size: "stage",
        }),
        config.label
          ? Dom.el("span", {
              className: "storybook-character__label",
              text: config.label,
            })
          : null,
      ],
    );
  }

  ForestAdventure.Character = {
    characterArt,
    characterButton,
    characterToken,
    characters,
  };
})(window);
