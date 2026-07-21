(function initMiniGameUtils(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom } = ForestAdventure;

  function getStarsForAttempts(attempts) {
    if (attempts <= 1) {
      return 3;
    }

    if (attempts === 2) {
      return 2;
    }

    return 1;
  }

  function createSession(ctx, options, gameId) {
    const pack = ctx.levels.getLevelPack(gameId);
    const totalLevels = pack.targetLevelCount;
    const progress = ctx.progress.getGameProgress(gameId);
    const requestedLevel = Number(options?.level || progress.lastLevel || 1);

    return {
      allDone: progress.completedLevels.length >= totalLevels,
      currentLevel: Math.min(
        totalLevels,
        Math.max(1, Math.min(requestedLevel, progress.unlockedLevel || 1)),
      ),
      isReplay: ctx.params?.mode === "replay" || options?.mode === "replay",
      pack,
      totalLevels,
    };
  }

  function createHeader(currentLevel, onSpeak) {
    return Dom.el("div", { className: "pattern-game__header" }, [
      Dom.el("div", { className: "pattern-level-pill" }, [
        Dom.el("span", {
          className: "pattern-level-pill__number",
          text: `第 ${currentLevel} 关`,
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
        onClick: onSpeak,
      }),
    ]);
  }

  function createTrail(ctx, gameId, currentLevel, totalLevels, onSelect, title) {
    const progress = ctx.progress.getGameProgress(gameId);

    return ForestAdventure.LevelTrail.create({
      ariaLabel: `${title}关卡 ${currentLevel} / ${totalLevels}`,
      completedLevels: progress.completedLevels,
      currentLevel,
      onSelect,
      starsByLevel: progress.starsByLevel,
      totalLevels,
      unlockedLevel: progress.unlockedLevel,
    });
  }

  function createHelper(characterId, helperText, className) {
    return Dom.el("div", { className }, [
      ForestAdventure.Character.characterToken({
        id: characterId,
        mood: "curious",
        size: "small",
      }),
      Dom.el("div", { className: `${className}__bubble` }, [
        ForestAdventure.UI.icon("sparkles"),
        Dom.el("span", { className: "sr-only", text: helperText }),
      ]),
    ]);
  }

  function createFinish(ctx, options) {
    const config = {
      gameId: "",
      onReplay: null,
      speech: "太棒了，完成啦。",
    };
    Object.assign(config, options || {});

    return Dom.el("div", { className: "pattern-finish" }, [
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
          onClick: config.onReplay,
        }),
      ]),
    ]);
  }

  function goToLevel(ctx, gameId, state, sourceNode, callbacks) {
    const targetLevel = Math.min(
      state.totalLevels,
      Math.max(1, Number(callbacks.levelNumber) || 1),
    );
    const levelState = ctx.progress.getLevelState(gameId, targetLevel);

    if (levelState === Constants.levelState.locked) {
      ctx.audio.play("locked");
      ctx.animations.wiggle(sourceNode);
      ctx.audio.speak(callbacks.lockedSpeech || "这一关还没解锁。");
      return;
    }

    state.currentLevel = targetLevel;
    callbacks.resetRound?.();
    ctx.progress.setLastLevel(gameId, targetLevel);
    ctx.progress.setCurrentScene(Constants.scenes.game, {
      gameId,
      level: targetLevel,
      mode: levelState === Constants.levelState.completed ? "replay" : undefined,
    });
    ctx.audio.play("level");
    ctx.audio.speak(`去第 ${targetLevel} 关。`);
    ctx.animations.pop(sourceNode);
    callbacks.renderLevel?.();
  }

  ForestAdventure.MiniGameUtils = {
    createFinish,
    createHeader,
    createHelper,
    createSession,
    createTrail,
    getStarsForAttempts,
    goToLevel,
  };
})(window);
