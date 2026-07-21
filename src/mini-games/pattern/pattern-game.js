(function initPatternGame(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom } = ForestAdventure;
  const gameId = Constants.gameIds.pattern;

  function makeSvg(markup) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "pattern-item__art");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.innerHTML = markup;

    return svg;
  }

  function itemMarkup(item) {
    const color = item.color;
    const accent = item.accent;

    switch (item.family) {
      case "mushroom":
        return `
          <path d="M18 54c2-22 19-35 34-35s31 13 34 35c-14 8-53 8-68 0Z" fill="${color}" stroke="#5f5145" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="36" cy="40" r="6" fill="${accent}"/>
          <circle cx="55" cy="31" r="5" fill="${accent}"/>
          <circle cx="66" cy="47" r="6" fill="${accent}"/>
          <path d="M42 53h21l6 30c-12 7-25 7-34 0l7-30Z" fill="#fff3de" stroke="#5f5145" stroke-width="4" stroke-linejoin="round"/>
        `;
      case "acorn":
        return `
          <path d="M24 36c10-17 43-18 54 0v16H24V36Z" fill="${accent}" stroke="#5b4631" stroke-width="4" stroke-linejoin="round"/>
          <path d="M33 48h34c6 11 3 30-17 38-20-8-23-27-17-38Z" fill="${color}" stroke="#5b4631" stroke-width="4" stroke-linejoin="round"/>
          <path d="M47 22c7 0 11 6 10 14" fill="none" stroke="#5b4631" stroke-width="5" stroke-linecap="round"/>
          <path d="M31 41h38" fill="none" stroke="#745638" stroke-width="4" stroke-linecap="round"/>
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
      case "berry":
        return `
          <path d="M46 29c4-10 13-13 23-10-8 4-12 9-14 17" fill="${accent}" stroke="#4d6f4b" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="39" cy="52" r="18" fill="${color}" stroke="#5f5145" stroke-width="4"/>
          <circle cx="61" cy="52" r="18" fill="${color}" stroke="#5f5145" stroke-width="4"/>
          <circle cx="50" cy="72" r="18" fill="${color}" stroke="#5f5145" stroke-width="4"/>
          <circle cx="35" cy="45" r="4" fill="#fff7ec" opacity=".72"/>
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
      case "pinecone":
        return `
          <ellipse cx="50" cy="54" rx="24" ry="34" fill="${color}" stroke="#5f432e" stroke-width="4"/>
          <path d="M34 36c10 7 21 7 32 0M29 50c13 9 29 9 42 0M31 64c12 8 26 8 38 0M38 77c8 5 16 5 24 0" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
          <path d="M50 18c8 4 10 10 7 18" fill="none" stroke="#5f432e" stroke-width="5" stroke-linecap="round"/>
        `;
      case "carrot":
        return `
          <path d="M48 29c-14 11-17 34-8 58 22-12 36-31 31-55-8-5-16-6-23-3Z" fill="${color}" stroke="#68442e" stroke-width="4" stroke-linejoin="round"/>
          <path d="M48 30c-10-14-2-22 10-14M54 31c3-16 17-18 21-6M51 32c-13-4-20 1-21 11" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
          <path d="M46 48h16M43 62h13M48 75h10" stroke="#bd6d35" stroke-width="4" stroke-linecap="round"/>
        `;
      case "apple":
        return `
          <path d="M51 28c-9-7-20-4-27 6-12 18-2 47 25 50 29-3 39-32 25-50-7-9-16-12-23-6Z" fill="${color}" stroke="#634646" stroke-width="4" stroke-linejoin="round"/>
          <path d="M50 28c-1-9 3-15 11-18" fill="none" stroke="#634646" stroke-width="5" stroke-linecap="round"/>
          <path d="M58 20c10-8 21-6 25 3-11 5-19 5-25-3Z" fill="${accent}" stroke="#4d6f4b" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="39" cy="42" r="6" fill="#fff3de" opacity=".58"/>
        `;
      case "star":
        return `
          <path d="M50 13 60 39l27 2-21 17 7 27-23-15-23 15 7-27-21-17 27-2 10-26Z" fill="${color}" stroke="#7b5b35" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="42" cy="48" r="4" fill="#fff5d2" opacity=".76"/>
        `;
      case "pebble":
        return `
          <path d="M22 58c0-21 24-37 47-28 22 8 20 38 5 49-18 13-52 2-52-21Z" fill="${color}" stroke="${accent}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M38 43c9-5 21-6 31 0" fill="none" stroke="#f4eadb" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        `;
      case "shell":
        return `
          <path d="M20 76c6-31 22-50 30-50s24 19 30 50H20Z" fill="${color}" stroke="#7b5a52" stroke-width="4" stroke-linejoin="round"/>
          <path d="M50 27v49M35 40c7 10 10 22 10 36M65 40c-7 10-10 22-10 36M25 62c12 3 38 3 50 0" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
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

  function itemTile(ctx, itemId, options) {
    const config = {
      className: "",
      isChoice: false,
      isAnswer: false,
      onClick: null,
    };
    Object.assign(config, options || {});

    const item = getItem(ctx, itemId);
    const content = [
      makeSvg(itemMarkup(item)),
      Dom.el("span", {
        className: "sr-only",
        text: item.label,
      }),
    ];

    if (config.isChoice) {
      return Dom.el(
        "button",
        {
          className: `pattern-item pattern-item--choice ${config.className}`.trim(),
          attrs: {
            type: "button",
            "aria-label": item.label,
            "data-answer": itemId,
          },
          style: {
            "--item-color": item.color,
            "--item-accent": item.accent,
          },
          on: {
            click: config.onClick,
          },
        },
        content,
      );
    }

    return Dom.el(
      "div",
      {
        className: `pattern-item ${config.className}`.trim(),
        attrs: {
          "aria-label": item.label,
        },
        style: {
          "--item-color": item.color,
          "--item-accent": item.accent,
        },
      },
      content,
    );
  }

  function answerSlot() {
    return Dom.el("div", { className: "pattern-item pattern-item--empty" }, [
      Dom.el("span", { className: "pattern-item__question", text: "?" }),
    ]);
  }

  function levelMessage(level, totalLevels) {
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

  function mount(ctx, options) {
    const pack = getPack(ctx);
    const levels = pack.levels;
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
    const timers = new Set();
    const root = Dom.el("section", { className: "pattern-game" });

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
      ctx.audio.speak(levelData?.helper || "看看规律，选下一个。");
    }

    function goToLevel(levelNumber, sourceNode) {
      const targetLevel = Math.min(totalLevels, Math.max(1, Number(levelNumber) || 1));
      const levelState = ctx.progress.getLevelState(gameId, targetLevel);

      if (levelState === Constants.levelState.locked) {
        ctx.audio.play("locked");
        ctx.animations.wiggle(sourceNode);
        ctx.audio.speak("这朵小花还没开。");
        return;
      }

      currentLevel = targetLevel;
      attempts = 0;
      isLocked = false;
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
        Dom.el("div", { className: "pattern-finish" }, [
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
                renderLevel();
              },
            }),
          ]),
        ]),
      );
      ctx.animations.celebrate(root);
      ctx.audio.play("complete");
      ctx.audio.speak("太棒了，找规律的小路走完啦。");
    }

    function selectChoice(choiceId, choiceNode) {
      if (isLocked) {
        return;
      }

      const levelData = ctx.levels.getLevel(gameId, currentLevel);
      attempts += 1;
      ctx.audio.play("choice");

      if (choiceId !== levelData.answer) {
        choiceNode.classList.add("is-wrong");
        ctx.animations.wiggle(choiceNode);
        ctx.animations.encourage(root.querySelector(".pattern-helper"));
        ctx.audio.play("retry");
        ctx.audio.speak("没关系，再看一看。");
        choiceNode.addEventListener(
          "animationend",
          () => choiceNode.classList.remove("is-wrong", "is-wiggling"),
          { once: true },
        );
        return;
      }

      isLocked = true;
      const answerSlotNode = root.querySelector(".pattern-item--empty");
      const stars = getStarsForAttempts(attempts);
      const nextLevel = Math.min(totalLevels, currentLevel + 1);

      choiceNode.classList.add("is-correct");
      ctx.animations.answerFly(choiceNode);
      const answerTile = itemTile(ctx, levelData.answer, {
        className: "pattern-item--answer is-correct",
      });
      answerSlotNode?.replaceWith(answerTile);
      ctx.animations.glow(answerTile);
      ctx.progress.completeLevel(gameId, currentLevel, {
        nextLevel,
        stars,
      });
      ctx.progress.setCurrentScene(Constants.scenes.game, {
        gameId,
        level: currentLevel === totalLevels ? totalLevels : nextLevel,
      });
      ctx.audio.play("success");
      ctx.audio.speak("找到了。");
      ctx.animations.celebrate(root);

      setTimer(() => {
        if (currentLevel >= totalLevels) {
          renderComplete();
          return;
        }

        currentLevel += 1;
        attempts = 0;
        isLocked = false;
        renderLevel();
      }, 1050);
    }

    function renderLevel() {
      const levelData = ctx.levels.getLevel(gameId, currentLevel);
      const latestProgress = ctx.progress.getGameProgress(gameId);

      if (!levelData) {
        renderComplete();
        return;
      }

      isLocked = false;
      const sequenceItems = levelData.sequence.map((itemId) =>
        itemTile(ctx, itemId, { className: "pattern-item--sequence" }),
      );

      const choiceItems = levelData.answerChoices.map((itemId) =>
        itemTile(ctx, itemId, {
          isChoice: true,
          onClick(event) {
            selectChoice(itemId, event.currentTarget);
          },
        }),
      );

      root.replaceChildren(
        Dom.el("div", { className: "pattern-game__header" }, [
          Dom.el("div", { className: "pattern-level-pill" }, [
            Dom.el("span", {
              className: "pattern-level-pill__number",
              text: levelMessage(currentLevel, totalLevels),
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
          ariaLabel: `找规律关卡 ${currentLevel} / ${totalLevels}`,
          completedLevels: latestProgress.completedLevels,
          currentLevel,
          onSelect: goToLevel,
          starsByLevel: latestProgress.starsByLevel,
          totalLevels,
          unlockedLevel: latestProgress.unlockedLevel,
        }),
        Dom.el("div", { className: "pattern-helper" }, [
          ForestAdventure.Character.characterToken({
            id: "rabbit",
            mood: "curious",
            size: "small",
          }),
          Dom.el("div", { className: "pattern-helper__bubble" }, [
            ForestAdventure.UI.icon("sparkles"),
            Dom.el("span", { className: "sr-only", text: levelData.helper }),
          ]),
        ]),
        Dom.el("div", { className: "pattern-board" }, [
          Dom.el("div", { className: "pattern-sequence" }, [
            sequenceItems,
            answerSlot(),
          ]),
          Dom.el("div", { className: "pattern-choices" }, choiceItems),
        ]),
      );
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
    title: "找规律",
    mount,
  });
})(window);
