(function initHomesGame(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom } = ForestAdventure;
  const gameId = Constants.gameIds.homes;

  const housePalettes = {
    berry: {
      roof: "#df7d8c",
      wall: "#ffe8e6",
      trim: "#b15f6b",
    },
    clay: {
      roof: "#c7825d",
      wall: "#ffe1c7",
      trim: "#8b5d43",
    },
    honey: {
      roof: "#f7c86d",
      wall: "#fff2c8",
      trim: "#a97732",
    },
    leaf: {
      roof: "#79b477",
      wall: "#e0f0d8",
      trim: "#54795f",
    },
    mint: {
      roof: "#79bfd0",
      wall: "#e2f3f1",
      trim: "#4e8892",
    },
    water: {
      roof: "#8bb9e0",
      wall: "#e0eff7",
      trim: "#4e7798",
    },
  };

  function makeSvg(markup, className) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.innerHTML = markup;

    return svg;
  }

  function clueMarkup(item) {
    const color = item.color;
    const accent = item.accent;

    switch (item.family) {
      case "carrot":
        return `
          <path d="M43 31c-14 12-16 34-6 55 21-11 34-30 29-52-7-5-15-6-23-3Z" fill="${color}" stroke="#68442e" stroke-width="4" stroke-linejoin="round"/>
          <path d="M45 31c-10-13-2-21 10-13M52 33c2-16 17-18 20-6M47 34c-12-4-19 1-20 10" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
          <path d="M42 49h15M40 62h13M45 74h9" stroke="#bd6d35" stroke-width="4" stroke-linecap="round"/>
        `;
      case "ear":
        return `
          <ellipse cx="39" cy="49" rx="13" ry="32" fill="${color}" stroke="#7b6656" stroke-width="4" transform="rotate(-11 39 49)"/>
          <ellipse cx="64" cy="47" rx="13" ry="34" fill="${color}" stroke="#7b6656" stroke-width="4" transform="rotate(12 64 47)"/>
          <ellipse cx="40" cy="50" rx="5" ry="21" fill="${accent}"/>
          <ellipse cx="64" cy="49" rx="5" ry="22" fill="${accent}"/>
        `;
      case "flower":
        return `
          <ellipse cx="50" cy="28" rx="12" ry="20" fill="${color}" stroke="#684e59" stroke-width="3"/>
          <ellipse cx="50" cy="72" rx="12" ry="20" fill="${color}" stroke="#684e59" stroke-width="3"/>
          <ellipse cx="28" cy="50" rx="20" ry="12" fill="${color}" stroke="#684e59" stroke-width="3"/>
          <ellipse cx="72" cy="50" rx="20" ry="12" fill="${color}" stroke="#684e59" stroke-width="3"/>
          <circle cx="50" cy="50" r="14" fill="${accent}" stroke="#684e59" stroke-width="3"/>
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
      case "bowl":
        return `
          <path d="M22 54h56c-2 20-13 31-28 31S24 74 22 54Z" fill="#fff4df" stroke="#7b5a52" stroke-width="4" stroke-linejoin="round"/>
          <path d="M20 52c8 8 52 8 60 0" fill="none" stroke="#7b5a52" stroke-width="5" stroke-linecap="round"/>
          <circle cx="39" cy="47" r="11" fill="${color}" stroke="#734654" stroke-width="3"/>
          <circle cx="55" cy="44" r="10" fill="#79bfd0" stroke="#4b7180" stroke-width="3"/>
          <circle cx="62" cy="55" r="10" fill="${color}" stroke="#734654" stroke-width="3"/>
        `;
      case "bone":
        return `
          <path d="M31 32c-7-8-21 1-15 12-11 2-9 18 2 20 1 12 18 12 21 1l22-22c11 3 21-13 10-20 4-11-12-17-19-7-8-4-19 6-14 16L16 54" fill="${color}" stroke="${accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        `;
      case "ball":
        return `
          <circle cx="50" cy="50" r="34" fill="${color}" stroke="#4b7180" stroke-width="4"/>
          <path d="M18 52c18 2 34-7 45-28M36 82c-2-20 8-38 30-53M67 78c-9-18-25-28-49-27" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
        `;
      case "collar":
        return `
          <path d="M22 41c11 17 45 18 57 0l-5 27c-13 10-32 10-46 0L22 41Z" fill="${color}" stroke="#4e7798" stroke-width="4" stroke-linejoin="round"/>
          <path d="M26 47h49" stroke="#fff9ef" stroke-width="6" stroke-linecap="round"/>
          <circle cx="51" cy="64" r="9" fill="${accent}" stroke="#7b5b35" stroke-width="3"/>
        `;
      case "acorn":
        return `
          <path d="M25 37c10-18 41-19 52 0v15H25V37Z" fill="${accent}" stroke="#5b4631" stroke-width="4" stroke-linejoin="round"/>
          <path d="M35 49h30c7 13 2 29-15 37-17-8-22-24-15-37Z" fill="${color}" stroke="#5b4631" stroke-width="4" stroke-linejoin="round"/>
          <path d="M48 23c7 0 10 6 9 14" fill="none" stroke="#5b4631" stroke-width="5" stroke-linecap="round"/>
          <path d="M32 42h36" fill="none" stroke="#745638" stroke-width="4" stroke-linecap="round"/>
        `;
      case "pinecone":
        return `
          <ellipse cx="50" cy="55" rx="24" ry="33" fill="${color}" stroke="#5f432e" stroke-width="4"/>
          <path d="M35 38c10 7 20 7 30 0M30 51c13 9 27 9 40 0M32 64c11 8 25 8 36 0M39 77c7 5 15 5 22 0" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
          <path d="M50 19c8 4 10 10 7 18" fill="none" stroke="#5f432e" stroke-width="5" stroke-linecap="round"/>
        `;
      case "leaf":
        return `
          <path d="M17 59c22-35 55-40 67-36 3 25-23 56-63 52 15-10 30-25 41-42-15 15-32 27-45 26Z" fill="${color}" stroke="${accent}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M22 76c14-18 30-31 49-45" fill="none" stroke="#fff9ef" stroke-width="4" stroke-linecap="round"/>
        `;
      default:
        return `
          <circle cx="50" cy="50" r="34" fill="${color}" stroke="${accent}" stroke-width="4"/>
        `;
    }
  }

  function getPack(ctx) {
    return ctx.levels.getLevelPack(gameId);
  }

  function getItem(ctx, itemId) {
    return getPack(ctx).visualItems[itemId];
  }

  function levelMessage(level) {
    return `第 ${level} 关`;
  }

  function getStarsForAttempts(attempts) {
    if (attempts <= 1) {
      return 3;
    }

    if (attempts === 2) {
      return 2;
    }

    return 1;
  }

  function clueToken(ctx, clueId) {
    const item = getItem(ctx, clueId);

    return Dom.el(
      "div",
      {
        className: "homes-clue",
        attrs: {
          "aria-label": item.label,
        },
      },
      [
        makeSvg(clueMarkup(item), "homes-clue__art"),
        Dom.el("span", { className: "sr-only", text: item.label }),
      ],
    );
  }

  function houseCard(ctx, house, levelData, answeredCharacter) {
    const isTarget = house.id === levelData.targetHouseId;
    const palette = housePalettes[house.style] || housePalettes.mint;
    const residentVisible = isTarget && answeredCharacter;

    return Dom.el(
      "section",
      {
        className: [
          "homes-house",
          isTarget ? "homes-house--target" : "",
          residentVisible ? "is-filled" : "",
        ]
          .filter(Boolean)
          .join(" "),
        attrs: {
          "aria-label": isTarget ? "要找的小屋" : "小屋",
        },
        dataset: {
          houseId: house.id,
        },
        style: {
          "--house-roof": palette.roof,
          "--house-trim": palette.trim,
          "--house-wall": palette.wall,
        },
      },
      [
        Dom.el("div", { className: "homes-house__roof" }),
        Dom.el("div", { className: "homes-house__body" }, [
          isTarget
            ? Dom.el("span", {
                className: "homes-house__target-mark",
                text: "?",
              })
            : null,
          Dom.el(
            "div",
            { className: "homes-house__clues" },
            house.clueIds.map((clueId) => clueToken(ctx, clueId)),
          ),
          Dom.el(
            "div",
            { className: "homes-house__resident" },
            residentVisible
              ? ForestAdventure.Character.characterToken({
                  id: answeredCharacter,
                  mood: "happy",
                  size: "small",
                })
              : Dom.el("span", { className: "homes-house__door" }),
          ),
        ]),
      ],
    );
  }

  function characterChoice(ctx, characterId, onClick) {
    const item = getItem(ctx, characterId);

    return Dom.el(
      "button",
      {
        className: "homes-character-choice",
        attrs: {
          type: "button",
          "aria-label": item.label,
          "data-answer": characterId,
        },
        on: {
          click: onClick,
        },
      },
      [
        ForestAdventure.Character.characterToken({
          id: item.characterId,
          mood: "happy",
          size: "large",
        }),
        Dom.el("span", { className: "sr-only", text: item.label }),
      ],
    );
  }

  function mount(ctx, options) {
    const pack = getPack(ctx);
    const totalLevels = pack.targetLevelCount;
    const initialProgress = ctx.progress.getGameProgress(gameId);
    const requestedLevel = Number(options?.level || initialProgress.lastLevel || 1);
    const isReplay = ctx.params?.mode === "replay" || options?.mode === "replay";
    const allDone = initialProgress.completedLevels.length >= totalLevels;
    let currentLevel = Math.min(
      totalLevels,
      Math.max(1, Math.min(requestedLevel, initialProgress.unlockedLevel || 1)),
    );
    let attempts = 0;
    let isLocked = false;
    let answeredCharacter = "";
    const timers = new Set();
    const root = Dom.el("section", { className: "homes-game" });

    function setTimer(callback, delay) {
      const timer = global.setTimeout(() => {
        timers.delete(timer);
        callback();
      }, delay);
      timers.add(timer);
      return timer;
    }

    function speakLevel(level) {
      const levelData = ctx.levels.getLevel(gameId, level);
      ctx.audio.speak(levelData?.helper || "看看小屋线索，找主人。");
    }

    function goToLevel(levelNumber, sourceNode) {
      const targetLevel = Math.min(totalLevels, Math.max(1, Number(levelNumber) || 1));
      const levelState = ctx.progress.getLevelState(gameId, targetLevel);

      if (levelState === Constants.levelState.locked) {
        ctx.audio.play("locked");
        ctx.animations.wiggle(sourceNode);
        ctx.audio.speak("这间小屋还没亮灯。");
        return;
      }

      currentLevel = targetLevel;
      attempts = 0;
      isLocked = false;
      answeredCharacter = "";
      ctx.progress.setLastLevel(gameId, targetLevel);
      ctx.progress.setCurrentScene(Constants.scenes.game, {
        gameId,
        level: targetLevel,
        mode:
          levelState === Constants.levelState.completed ? "replay" : undefined,
      });
      ctx.audio.play("level");
      ctx.audio.speak(`去第 ${targetLevel} 关。`);
      ctx.animations.pop(sourceNode);
      renderLevel();
    }

    function renderComplete() {
      root.replaceChildren(
        Dom.el("div", { className: "pattern-finish homes-finish" }, [
          Dom.el("div", { className: "character-row" }, [
            ForestAdventure.Character.characterToken({ id: "rabbit" }),
            ForestAdventure.Character.characterToken({ id: "bear" }),
            ForestAdventure.Character.characterToken({ id: "dog" }),
            ForestAdventure.Character.characterToken({ id: "squirrel" }),
          ]),
          Dom.el("h2", { className: "pattern-finish__title", text: "完成啦" }),
          Dom.el("div", { className: "pattern-finish__stars", text: "★ ★ ★" }),
          Dom.el("div", { className: "pattern-finish__actions" }, [
            ForestAdventure.UI.button({
              iconName: "map",
              label: "地图",
              variant: "leaf",
              size: "large",
              soundCue: "mapOpen",
              onClick() {
                ctx.go(Constants.scenes.map);
              },
            }),
            ForestAdventure.UI.button({
              iconName: "reset",
              label: "再玩",
              variant: "primary",
              size: "large",
              soundCue: "start",
              onClick() {
                ctx.progress.setLastLevel(gameId, 1);
                ctx.progress.setCurrentScene(Constants.scenes.game, {
                  gameId,
                  level: 1,
                  mode: "replay",
                });
                currentLevel = 1;
                attempts = 0;
                isLocked = false;
                answeredCharacter = "";
                renderLevel();
              },
            }),
          ]),
        ]),
      );
      ctx.animations.celebrate(root);
      ctx.audio.play("complete");
      ctx.audio.speak("太棒了，小屋都找到主人啦。");
    }

    function selectChoice(characterId, choiceNode) {
      if (isLocked) {
        return;
      }

      const levelData = ctx.levels.getLevel(gameId, currentLevel);
      attempts += 1;
      ctx.audio.play("choice");

      if (characterId !== levelData.answer) {
        choiceNode.classList.add("is-wrong");
        ctx.animations.wiggle(choiceNode);
        ctx.animations.encourage(root.querySelector(".homes-helper"));
        ctx.audio.play("retry");
        ctx.audio.speak("再看看小屋里的小图标。");
        choiceNode.addEventListener(
          "animationend",
          () => choiceNode.classList.remove("is-wrong", "is-wiggling"),
          { once: true },
        );
        return;
      }

      isLocked = true;
      answeredCharacter = characterId;
      const stars = getStarsForAttempts(attempts);
      const nextLevel = Math.min(totalLevels, currentLevel + 1);
      const targetHouse = root.querySelector(
        `[data-house-id="${levelData.targetHouseId}"]`,
      );
      const residentSlot = targetHouse?.querySelector(".homes-house__resident");

      choiceNode.classList.add("is-correct");
      ctx.animations.answerFly(choiceNode);
      ctx.progress.completeLevel(gameId, currentLevel, {
        nextLevel,
        stars,
      });
      ctx.progress.setCurrentScene(Constants.scenes.game, {
        gameId,
        level: currentLevel === totalLevels ? totalLevels : nextLevel,
      });
      targetHouse?.classList.add("is-filled");
      residentSlot?.replaceChildren(
        ForestAdventure.Character.characterToken({
          id: characterId,
          mood: "happy",
          size: "small",
        }),
      );
      ctx.animations.glow(targetHouse);
      ctx.audio.play("success");
      ctx.audio.speak("找到主人啦。");
      ctx.animations.celebrate(root);

      setTimer(() => {
        if (currentLevel >= totalLevels) {
          renderComplete();
          return;
        }

        currentLevel += 1;
        attempts = 0;
        isLocked = false;
        answeredCharacter = "";
        renderLevel();
      }, 1100);
    }

    function renderBoard(levelData) {
      const board = root.querySelector(".homes-board");

      if (!board) {
        return;
      }

      board.replaceChildren(
        Dom.el(
          "div",
          { className: "homes-houses" },
          levelData.houses.map((house) =>
            houseCard(ctx, house, levelData, answeredCharacter),
          ),
        ),
        Dom.el(
          "div",
          { className: "homes-choices" },
          levelData.answerChoices.map((characterId) =>
            characterChoice(ctx, characterId, (event) => {
              selectChoice(characterId, event.currentTarget);
            }),
          ),
        ),
      );
    }

    function renderLevel() {
      const levelData = ctx.levels.getLevel(gameId, currentLevel);
      const latestProgress = ctx.progress.getGameProgress(gameId);

      if (!levelData) {
        renderComplete();
        return;
      }

      isLocked = false;
      answeredCharacter = "";
      root.replaceChildren(
        Dom.el("div", { className: "pattern-game__header" }, [
          Dom.el("div", { className: "pattern-level-pill" }, [
            Dom.el("span", {
              className: "pattern-level-pill__number",
              text: levelMessage(currentLevel),
            }),
            Dom.el("span", {
              className: "pattern-level-pill__stars",
              text: "★ ★ ★",
            }),
          ]),
          ForestAdventure.UI.button({
            iconName: "voiceOn",
            variant: "quiet",
            ariaLabel: "再听一次",
            title: "再听一次",
            onClick() {
              speakLevel(currentLevel);
            },
          }),
        ]),
        ForestAdventure.LevelTrail.create({
          ariaLabel: `住哪间关卡 ${currentLevel} / ${totalLevels}`,
          completedLevels: latestProgress.completedLevels,
          currentLevel,
          onSelect: goToLevel,
          starsByLevel: latestProgress.starsByLevel,
          totalLevels,
          unlockedLevel: latestProgress.unlockedLevel,
        }),
        Dom.el("div", { className: "homes-helper" }, [
          ForestAdventure.Character.characterToken({
            id: "bear",
            mood: "curious",
            size: "small",
          }),
          Dom.el("div", { className: "homes-helper__bubble" }, [
            ForestAdventure.UI.icon("sparkles"),
            Dom.el("span", { className: "sr-only", text: levelData.helper }),
          ]),
        ]),
        Dom.el("div", { className: "homes-board" }),
      );
      renderBoard(levelData);
      ctx.animations.sceneEnter(root);
      ctx.audio.play("level");
      speakLevel(currentLevel);
    }

    ctx.host.replaceChildren(root);

    if (allDone && !isReplay) {
      renderComplete();
    } else {
      renderLevel();
    }

    return function cleanup() {
      timers.forEach((timer) => global.clearTimeout(timer));
      timers.clear();
      ctx.host.replaceChildren();
    };
  }

  ForestAdventure.MiniGames.register({
    id: gameId,
    title: "住哪间",
    mount,
  });
})(window);
