(function initSortingGame(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom, MiniGameUtils } = ForestAdventure;
  const gameId = Constants.gameIds.sorting;

  function mount(ctx, options) {
    const session = MiniGameUtils.createSession(ctx, options, gameId);
    const state = {
      ...session,
      attempts: 0,
      isLocked: false,
      selectedItems: new Set(),
    };
    const timers = new Set();
    const root = Dom.el("section", { className: "sorting-game" });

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
      state.selectedItems = new Set();
    }

    function speakLevel() {
      const levelData = ctx.levels.getLevel(gameId, state.currentLevel);
      ctx.audio.speak(levelData?.helper || "把同一类放进篮子。");
    }

    function renderComplete() {
      root.replaceChildren(
        MiniGameUtils.createFinish(ctx, {
          gameId,
          speech: "太棒了，篮子都分好啦。",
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
      ctx.audio.speak("太棒了，篮子都分好啦。");
    }

    function completeLevel() {
      state.isLocked = true;
      const stars = MiniGameUtils.getStarsForAttempts(state.attempts);
      const nextLevel = Math.min(state.totalLevels, state.currentLevel + 1);

      ctx.progress.completeLevel(gameId, state.currentLevel, {
        nextLevel,
        stars,
      });
      ctx.progress.setCurrentScene(Constants.scenes.game, {
        gameId,
        level: state.currentLevel === state.totalLevels ? state.totalLevels : nextLevel,
      });
      ctx.audio.play("success");
      ctx.audio.speak("都放好啦。");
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

    function updateBasketCount(levelData) {
      const countNode = root.querySelector(".sorting-basket__count");
      if (countNode) {
        countNode.textContent = `${state.selectedItems.size}/${levelData.targetItems.length}`;
      }
    }

    function selectItem(itemId, itemNode) {
      if (state.isLocked) {
        return;
      }

      const levelData = ctx.levels.getLevel(gameId, state.currentLevel);

      if (state.selectedItems.has(itemId)) {
        ctx.audio.play("choice");
        ctx.animations.pop(itemNode);
        ctx.audio.speak("已经放进去啦。");
        return;
      }

      state.attempts += 1;
      ctx.audio.play("choice");

      if (!levelData.targetItems.includes(itemId)) {
        itemNode.classList.add("is-wrong");
        ctx.animations.wiggle(itemNode);
        ctx.animations.encourage(root.querySelector(".sorting-helper"));
        ctx.audio.play("retry");
        ctx.audio.speak("这个先留在外面。");
        itemNode.addEventListener(
          "animationend",
          () => itemNode.classList.remove("is-wrong", "is-wiggling"),
          { once: true },
        );
        return;
      }

      state.selectedItems.add(itemId);
      itemNode.classList.add("is-correct", "is-sorted");
      ctx.animations.answerFly(itemNode);
      updateBasketCount(levelData);
      ctx.audio.play("sparkle");

      if (state.selectedItems.size >= levelData.targetItems.length) {
        completeLevel();
      } else {
        ctx.audio.speak("放进去啦。");
      }
    }

    function renderBoard(levelData) {
      const board = Dom.el("div", { className: "sorting-board" }, [
        Dom.el("section", { className: "sorting-basket" }, [
          Dom.el("div", { className: "sorting-basket__icon", text: levelData.groupIcon }),
          Dom.el("div", { className: "sorting-basket__label", text: levelData.groupLabel }),
          Dom.el("div", {
            className: "sorting-basket__count",
            text: `${state.selectedItems.size}/${levelData.targetItems.length}`,
          }),
        ]),
        Dom.el(
          "div",
          { className: "sorting-items" },
          levelData.itemChoices.map((itemId) =>
            ForestAdventure.ForestItems.tile(itemId, {
              isButton: true,
              className: state.selectedItems.has(itemId)
                ? "forest-item--choice is-sorted"
                : "forest-item--choice",
              visualItems: state.pack.visualItems,
              onClick(event) {
                selectItem(itemId, event.currentTarget);
              },
            }),
          ),
        ),
      ]);

      return board;
    }

    function goToLevel(levelNumber, sourceNode) {
      MiniGameUtils.goToLevel(ctx, gameId, state, sourceNode, {
        levelNumber,
        lockedSpeech: "这个篮子还没准备好。",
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
          "分一分",
        ),
        MiniGameUtils.createHelper("squirrel", levelData.helper, "sorting-helper"),
        renderBoard(levelData),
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
    title: "分一分",
    mount,
  });
})(window);
