(function initProgress(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Storage } = ForestAdventure;

  function createDefaultGameState() {
    return {
      unlockedLevel: 1,
      lastLevel: 1,
      completedLevels: [],
      starsByLevel: {},
    };
  }

  function createDefaultState() {
    const now = new Date().toISOString();

    return {
      version: 1,
      player: {
        nickname: "小小冒险家",
        createdAt: now,
        lastPlayedAt: now,
      },
      settings: {
        sound: true,
        voice: true,
        motion: true,
      },
      currentScene: {
        name: Constants.scenes.home,
        params: {},
      },
      lastAdventureScene: {
        name: Constants.scenes.map,
        params: {},
      },
      unlockedGames: [
        Constants.gameIds.pattern,
        Constants.gameIds.sorting,
        Constants.gameIds.spotDifference,
        Constants.gameIds.puzzle,
        Constants.gameIds.homes,
        Constants.gameIds.oddOne,
      ],
      games: {
        [Constants.gameIds.pattern]: createDefaultGameState(),
        [Constants.gameIds.sorting]: createDefaultGameState(),
        [Constants.gameIds.spotDifference]: createDefaultGameState(),
        [Constants.gameIds.puzzle]: createDefaultGameState(),
        [Constants.gameIds.homes]: createDefaultGameState(),
        [Constants.gameIds.oddOne]: createDefaultGameState(),
      },
    };
  }

  function normalizePositiveInteger(value, fallback) {
    const number = Number(value);

    return Number.isFinite(number) && number > 0
      ? Math.floor(number)
      : fallback;
  }

  function normalizeCompletedLevels(levels) {
    if (!Array.isArray(levels)) {
      return [];
    }

    return Array.from(
      new Set(
        levels
          .map((level) => normalizePositiveInteger(level, 0))
          .filter(Boolean),
      ),
    ).sort((a, b) => a - b);
  }

  function normalizeStarsByLevel(starsByLevel) {
    return Object.entries(starsByLevel || {}).reduce((result, [level, stars]) => {
      const normalizedLevel = normalizePositiveInteger(level, 0);
      const normalizedStars = Math.max(
        1,
        Math.min(3, normalizePositiveInteger(stars, 1)),
      );

      if (normalizedLevel) {
        result[normalizedLevel] = normalizedStars;
      }

      return result;
    }, {});
  }

  function normalizeGameState(gameState) {
    const source = {
      ...createDefaultGameState(),
      ...(gameState || {}),
    };
    const completedLevels = normalizeCompletedLevels(source.completedLevels);
    const starsByLevel = normalizeStarsByLevel(source.starsByLevel);
    const highestCompleted = completedLevels[completedLevels.length - 1] || 1;
    const unlockedLevel = Math.max(
      1,
      highestCompleted,
      normalizePositiveInteger(source.unlockedLevel, 1),
    );

    return {
      unlockedLevel,
      lastLevel: normalizePositiveInteger(source.lastLevel, unlockedLevel),
      completedLevels,
      starsByLevel,
    };
  }

  function mergeGames(defaultGames, savedGames) {
    const games = {
      ...defaultGames,
    };

    Object.entries(savedGames || {}).forEach(([gameId, gameState]) => {
      games[gameId] = {
        ...(games[gameId] || createDefaultGameState()),
        ...(gameState || {}),
      };
    });

    Object.keys(games).forEach((gameId) => {
      games[gameId] = normalizeGameState(games[gameId]);
    });

    return games;
  }

  function mergeState(defaultState, savedState) {
    const saved = savedState || {};
    const savedUnlockedGames = Array.isArray(saved.unlockedGames)
      ? saved.unlockedGames
      : [];

    return {
      ...defaultState,
      ...saved,
      player: {
        ...defaultState.player,
        ...(saved.player || {}),
      },
      settings: {
        ...defaultState.settings,
        ...(saved.settings || {}),
      },
      currentScene: {
        ...defaultState.currentScene,
        ...(saved.currentScene || {}),
      },
      lastAdventureScene: {
        ...defaultState.lastAdventureScene,
        ...(saved.lastAdventureScene || {}),
      },
      unlockedGames: Array.from(
        new Set([
          ...defaultState.unlockedGames,
          ...savedUnlockedGames.filter(Boolean),
        ]),
      ),
      games: mergeGames(defaultState.games, saved.games),
    };
  }

  function sanitizeParams(params) {
    return JSON.parse(JSON.stringify(params || {}));
  }

  function createProgress() {
    let state = mergeState(
      createDefaultState(),
      Storage.getJSON(Constants.saveKey, {}),
    );

    function persist() {
      state.player.lastPlayedAt = new Date().toISOString();
      Storage.setJSON(Constants.saveKey, state);
    }

    function getState() {
      return state;
    }

    function update(mutator) {
      mutator(state);
      persist();
      return state;
    }

    function setCurrentScene(name, params) {
      update((draft) => {
        draft.currentScene = {
          name,
          params: sanitizeParams(params),
        };

        if (name !== Constants.scenes.home) {
          draft.lastAdventureScene = {
            name,
            params: sanitizeParams(params),
          };
        }
      });
    }

    function ensureGame(gameId) {
      if (!state.games[gameId]) {
        state.games[gameId] = createDefaultGameState();
      }

      state.games[gameId] = normalizeGameState(state.games[gameId]);
      return state.games[gameId];
    }

    function getGameProgress(gameId) {
      return ensureGame(gameId);
    }

    function isGameUnlocked(gameId) {
      return state.unlockedGames.includes(gameId);
    }

    function getLevelState(gameId, levelNumber) {
      const game = ensureGame(gameId);
      const normalizedLevel = normalizePositiveInteger(levelNumber, 1);

      if (game.completedLevels.includes(normalizedLevel)) {
        return Constants.levelState.completed;
      }

      return normalizedLevel <= game.unlockedLevel
        ? Constants.levelState.ready
        : Constants.levelState.locked;
    }

    function getGameSummary(gameId, totalLevels) {
      const game = ensureGame(gameId);
      const targetLevelCount = Math.max(
        1,
        normalizePositiveInteger(
          totalLevels,
          Math.max(game.unlockedLevel, game.lastLevel, 1),
        ),
      );
      const completedLevels = game.completedLevels.filter(
        (level) => level <= targetLevelCount,
      );
      const totalStars = Object.entries(game.starsByLevel).reduce(
        (sum, [level, stars]) =>
          Number(level) <= targetLevelCount ? sum + Number(stars || 0) : sum,
        0,
      );

      return {
        completed: completedLevels.length >= targetLevelCount,
        completedCount: completedLevels.length,
        lastLevel: Math.min(targetLevelCount, Math.max(1, game.lastLevel)),
        maxStars: targetLevelCount * 3,
        totalLevels: targetLevelCount,
        totalStars,
        unlockedLevel: Math.min(
          targetLevelCount,
          Math.max(1, game.unlockedLevel),
        ),
      };
    }

    function unlockGame(gameId) {
      update((draft) => {
        if (!draft.unlockedGames.includes(gameId)) {
          draft.unlockedGames.push(gameId);
        }

        ensureGame(gameId);
      });
    }

    function completeLevel(gameId, levelNumber, result) {
      update((draft) => {
        const game = ensureGame(gameId);
        const normalizedLevel = Number(levelNumber);
        const nextLevel = Number(result?.nextLevel || normalizedLevel + 1);
        const stars = Math.max(1, Math.min(3, Number(result?.stars || 1)));

        if (!game.completedLevels.includes(normalizedLevel)) {
          game.completedLevels.push(normalizedLevel);
          game.completedLevels.sort((a, b) => a - b);
        }

        game.starsByLevel[normalizedLevel] = Math.max(
          stars,
          game.starsByLevel[normalizedLevel] || 0,
        );
        game.unlockedLevel = Math.max(game.unlockedLevel, nextLevel);
        game.lastLevel = nextLevel;
      });
    }

    function setLastLevel(gameId, levelNumber) {
      update(() => {
        const game = ensureGame(gameId);
        const normalizedLevel = Math.max(1, Number(levelNumber) || 1);

        game.lastLevel = normalizedLevel;
        game.unlockedLevel = Math.max(game.unlockedLevel, normalizedLevel);
      });
    }

    function updateSetting(name, value) {
      update((draft) => {
        draft.settings[name] = value;
      });
    }

    function getResumeTarget() {
      return state.lastAdventureScene || {
        name: Constants.scenes.map,
        params: {},
      };
    }

    function reset() {
      state = createDefaultState();
      persist();
    }

    return {
      completeLevel,
      getGameProgress,
      getGameSummary,
      getLevelState,
      getResumeTarget,
      getState,
      isGameUnlocked,
      reset,
      setCurrentScene,
      setLastLevel,
      unlockGame,
      update,
      updateSetting,
    };
  }

  ForestAdventure.Progress = {
    create: createProgress,
    createDefaultGameState,
    createDefaultState,
  };
})(window);
