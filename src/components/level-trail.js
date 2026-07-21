(function initLevelTrail(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom } = ForestAdventure;

  function starText(stars) {
    return "★".repeat(Math.max(0, Math.min(3, Number(stars || 0))));
  }

  function createLevelButton(config, levelNumber) {
    const completedLevels = new Set(config.completedLevels || []);
    const stars = Number(config.starsByLevel?.[levelNumber] || 0);
    const isCompleted = completedLevels.has(levelNumber);
    const isReady = levelNumber <= config.unlockedLevel;
    const isCurrent = levelNumber === config.currentLevel;
    const state = isCompleted
      ? Constants.levelState.completed
      : isReady
        ? Constants.levelState.ready
        : Constants.levelState.locked;
    const starsLabel = starText(stars);
    const stateText =
      state === Constants.levelState.completed
        ? `${stars || 1} 颗星`
        : state === Constants.levelState.ready
          ? "可以玩"
          : "还没解锁";

    return Dom.el(
      "button",
      {
        className: [
          "level-trail__button",
          isCurrent ? "is-current" : "",
          isCompleted ? "is-completed" : "",
        ]
          .filter(Boolean)
          .join(" "),
        attrs: {
          type: "button",
          "aria-disabled":
            state === Constants.levelState.locked ? "true" : null,
          "aria-label": `第 ${levelNumber} 关，${stateText}`,
          title: `第 ${levelNumber} 关`,
        },
        dataset: {
          level: levelNumber,
          state,
        },
        on: {
          click(event) {
            config.onSelect?.(levelNumber, event.currentTarget);
          },
        },
      },
      [
        Dom.el("span", {
          className: "level-trail__number",
          text: String(levelNumber),
        }),
        Dom.el("span", {
          className: "level-trail__stars",
          text: starsLabel,
        }),
      ],
    );
  }

  function create(options) {
    const config = {
      ariaLabel: "关卡进度",
      completedLevels: [],
      currentLevel: 1,
      onSelect: null,
      starsByLevel: {},
      totalLevels: 30,
      unlockedLevel: 1,
    };
    Object.assign(config, options || {});

    return Dom.el(
      "nav",
      {
        className: "level-trail",
        attrs: {
          "aria-label": config.ariaLabel,
        },
      },
      Dom.el(
        "div",
        { className: "level-trail__track" },
        Array.from({ length: config.totalLevels }, (_, index) =>
          createLevelButton(config, index + 1),
        ),
      ),
    );
  }

  ForestAdventure.LevelTrail = {
    create,
  };
})(window);
