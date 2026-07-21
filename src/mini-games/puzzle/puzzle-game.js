(function initPuzzleGame(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom, MiniGameUtils } = ForestAdventure;
  const gameId = Constants.gameIds.puzzle;

  function mount(ctx, options) {
    const session = MiniGameUtils.createSession(ctx, options, gameId);
    const state = {
      ...session,
      attempts: 0,
      isLocked: false,
    };
    const timers = new Set();
    const root = Dom.el("section", { className: "puzzle-game" });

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
      ctx.audio.speak(levelData?.helper || "找缺掉的拼图。");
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
      ctx.audio.speak("太棒了，拼图都补好啦。");
    }

    function completeLevel(choiceNode, levelData) {
      state.isLocked = true;
      const stars = MiniGameUtils.getStarsForAttempts(state.attempts);
      const nextLevel = Math.min(state.totalLevels, state.currentLevel + 1);
      const missingCell = root.querySelector(".puzzle-cell--empty");

      choiceNode.classList.add("is-correct");
      ctx.animations.answerFly(choiceNode);
      missingCell?.classList.remove("puzzle-cell--empty");
      missingCell?.classList.add("is-correct", "puzzle-cell--filled");
      missingCell?.replaceChildren(
        ForestAdventure.ForestItems.art(levelData.answer, {
          visualItems: state.pack.visualItems,
        }),
      );
      ctx.animations.glow(missingCell);
      ctx.progress.completeLevel(gameId, state.currentLevel, {
        nextLevel,
        stars,
      });
      ctx.progress.setCurrentScene(Constants.scenes.game, {
        gameId,
        level: state.currentLevel === state.totalLevels ? state.totalLevels : nextLevel,
      });
      ctx.audio.play("success");
      ctx.audio.speak("拼回去啦。");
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

    function selectPiece(itemId, choiceNode) {
      if (state.isLocked) {
        return;
      }

      const levelData = ctx.levels.getLevel(gameId, state.currentLevel);
      state.attempts += 1;
      ctx.audio.play("choice");

      if (itemId !== levelData.answer) {
        choiceNode.classList.add("is-wrong");
        ctx.animations.wiggle(choiceNode);
        ctx.animations.encourage(root.querySelector(".puzzle-helper"));
        ctx.audio.play("retry");
        ctx.audio.speak("这块还不合适。");
        choiceNode.addEventListener(
          "animationend",
          () => choiceNode.classList.remove("is-wrong", "is-wiggling"),
          { once: true },
        );
        return;
      }

      completeLevel(choiceNode, levelData);
    }

    function renderPuzzleGrid(levelData) {
      return Dom.el(
        "div",
        {
          className: "puzzle-grid",
          style: {
            "--puzzle-columns": levelData.columns,
          },
        },
        levelData.cells.map((itemId, index) => {
          if (index === levelData.missingIndex) {
            return Dom.el("div", { className: "puzzle-cell puzzle-cell--empty" }, [
              Dom.el("span", { className: "pattern-item__question", text: "?" }),
            ]);
          }

          return Dom.el(
            "div",
            { className: "puzzle-cell" },
            ForestAdventure.ForestItems.art(itemId, {
              visualItems: state.pack.visualItems,
            }),
          );
        }),
      );
    }

    function goToLevel(levelNumber, sourceNode) {
      MiniGameUtils.goToLevel(ctx, gameId, state, sourceNode, {
        levelNumber,
        lockedSpeech: "这块拼图还没找到。",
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
          "拼一拼",
        ),
        MiniGameUtils.createHelper("rabbit", levelData.helper, "puzzle-helper"),
        Dom.el("div", { className: "puzzle-board" }, [
          renderPuzzleGrid(levelData),
          Dom.el(
            "div",
            { className: "puzzle-choices" },
            levelData.answerChoices.map((itemId) =>
              ForestAdventure.ForestItems.tile(itemId, {
                isButton: true,
                className: "forest-item--choice puzzle-piece",
                visualItems: state.pack.visualItems,
                onClick(event) {
                  selectPiece(itemId, event.currentTarget);
                },
              }),
            ),
          ),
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
    title: "拼一拼",
    mount,
  });
})(window);
