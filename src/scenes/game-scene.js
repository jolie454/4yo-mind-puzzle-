(function initGameScene(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom } = ForestAdventure;

  function mount(ctx) {
    const gameId = ctx.params.gameId || Constants.gameIds.pattern;
    const gameConfig = ctx.levels.getGameConfig(gameId);
    const game = ForestAdventure.MiniGames.get(gameId);
    let cleanupGame = null;

    const host = Dom.el("div", { className: "game-host" });
    const topBar = ForestAdventure.UI.topBar({
      title: gameConfig?.title || "小游戏",
      onBack() {
        ctx.go(Constants.scenes.map);
      },
      actions: [ForestAdventure.UI.soundToggle(ctx)],
    });

    ctx.scene.replaceChildren(
      Dom.el("div", { className: "forest-layer" }),
      Dom.el("div", { className: "game-shell" }, [topBar, host]),
    );
    ctx.audio.startAmbience("game");

    if (!game) {
      host.replaceChildren(
        Dom.el("section", { className: "mini-game-placeholder" }, [
          Dom.el("h2", {
            className: "mini-game-placeholder__title",
            text: "小路还在准备",
          }),
          ForestAdventure.UI.button({
            icon: "🗺️",
            label: "回地图",
            variant: "leaf",
            onClick() {
              ctx.go(Constants.scenes.map);
            },
          }),
        ]),
      );
      return null;
    }

    cleanupGame = game.mount(
      {
        ...ctx,
        host,
      },
      {
        level: Number(ctx.params.level || 1),
      },
    );

    return function cleanup() {
      if (typeof cleanupGame === "function") {
        cleanupGame();
      }
    };
  }

  ForestAdventure.Scenes = ForestAdventure.Scenes || {};
  ForestAdventure.Scenes.GameScene = {
    mount,
  };
})(window);
