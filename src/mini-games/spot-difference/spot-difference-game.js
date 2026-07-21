(function initSpotDifferenceGame(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom, MiniGameUtils } = ForestAdventure;
  const gameId = Constants.gameIds.spotDifference;

  function mount(ctx, options) {
    const session = MiniGameUtils.createSession(ctx, options, gameId);
    const state = {
      ...session,
      attempts: 0,
      isLocked: false,
    };
    const timers = new Set();
    const root = Dom.el("section", { className: "difference-game" });

    function setTimer(callback, delay) {
      const timer = global.setTimeout(() => {
        timers.delete(timer);
        callback();
      }, delay);
      timers.add(timer);
      return timer;
    }

    function resetRound() {
      state.attempts = 0;
      state.isLocked = false;
    }

    function speakLevel() {
      const levelData = ctx.levels.getLevel(gameId, state.currentLevel);
      ctx.audio.speak(levelData?.helper || "看看右边哪里不一样。");
    }

    function renderComplete() {
      root.replaceChildren(
        MiniGameUtils.createFinish(ctx, {
          gameId,
          onReplay() {
            ctx.progress.setLastLevel(gameId, 1);
            ctx.progress.setCurrentScene(Constants.scenes.game, {
              gameId,
              level: 1,
              mode: "replay",
            });
            state.currentLevel = 1;
            resetRound();
            renderLevel();
          },
        }),
      );
      ctx.animations.celebrate(root);
      ctx.audio.play("complete");
      ctx.audio.speak("太棒了，不一样都找到了。");
    }

    function completeLevel(choiceNode) {
      state.isLocked = true;
      const stars = MiniGameUtils.getStarsForAttempts(state.attempts);
      const nextLevel = Math.min(state.totalLevels, state.currentLevel + 1);

      choiceNode.classList.add("is-correct");
      ctx.animations.answerFly(choiceNode);
      ctx.animations.glow(choiceNode);
      ctx.progress.completeLevel(gameId, state.currentLevel, {
        nextLevel,
        stars,
      });
      ctx.progress.setCurrentScene(Constants.scenes.game, {
        gameId,
        level: state.currentLevel === state.totalLevels ? state.totalLevels : nextLevel,
      });
      ctx.audio.play("success");
      ctx.audio.speak("这里变了。");
      ctx.animations.celebrate(root);

      setTimer(() => {
        if (state.currentLevel >= state.totalLevels) {
          renderComplete();
          return;
        }

        state.currentLevel += 1;
        resetRound();
        renderLevel();
      }, 1100);
    }

    function selectDifference(index, itemNode) {
      if (state.isLocked) {
        return;
      }

      const levelData = ctx.levels.getLevel(gameId, state.currentLevel);
      state.attempts += 1;
      ctx.audio.play("choice");

      if (index !== levelData.answerIndex) {
        itemNode.classList.add("is-wrong");
        ctx.animations.wiggle(itemNode);
        ctx.animations.encourage(root.querySelector(".difference-helper"));
        ctx.audio.play("retry");
        ctx.audio.speak("再比一比两边。");
        itemNode.addEventListener(
          "animationend",
          () => itemNode.classList.remove("is-wrong", "is-wiggling"),
          { once: true },
        );
        return;
      }

      completeLevel(itemNode);
    }

    function scenePanel(title, items, isRightSide) {
      const columns = items.length <= 4 ? 2 : 3;

      return Dom.el("section", { className: "difference-panel" }, [
        Dom.el("div", { className: "difference-panel__label", text: title }),
        Dom.el(
          "div",
          {
            className: "difference-grid",
            style: {
              "--difference-columns": columns,
            },
          },
          items.map((itemId, index) => {
            if (!isRightSide) {
              return Dom.el(
                "div",
                { className: "difference-cell" },
                ForestAdventure.ForestItems.art(itemId, {
                  visualItems: state.pack.visualItems,
                }),
              );
            }

            return ForestAdventure.ForestItems.tile(itemId, {
              isButton: true,
              className: "forest-item--choice difference-cell difference-cell--button",
              visualItems: state.pack.visualItems,
              onClick(event) {
                selectDifference(index, event.currentTarget);
              },
            });
          }),
        ),
      ]);
    }

    function goToLevel(levelNumber, sourceNode) {
      MiniGameUtils.goToLevel(ctx, gameId, state, sourceNode, {
        levelNumber,
        lockedSpeech: "这片叶子还没翻开。",
        renderLevel,
        resetRound,
      });
    }

    function renderLevel() {
      const levelData = ctx.levels.getLevel(gameId, state.currentLevel);

      if (!levelData) {
        renderComplete();
        return;
      }

      state.isLocked = false;
      root.replaceChildren(
        MiniGameUtils.createHeader(state.currentLevel, speakLevel),
        MiniGameUtils.createTrail(
          ctx,
          gameId,
          state.currentLevel,
          state.totalLevels,
          goToLevel,
          "找不同",
        ),
        MiniGameUtils.createHelper("bear", levelData.helper, "difference-helper"),
        Dom.el("div", { className: "difference-board" }, [
          scenePanel("这边", levelData.leftItems, false),
          scenePanel("右边", levelData.rightItems, true),
        ]),
      );
      ctx.animations.sceneEnter(root);
      ctx.audio.play("level");
      speakLevel();
    }

    ctx.host.replaceChildren(root);

    if (state.allDone && !state.isReplay) {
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
    title: "找不同",
    mount,
  });
})(window);
