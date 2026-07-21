(function initMapScene(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom } = ForestAdventure;

  function createMapNode(ctx, game) {
    const isUnlocked = ctx.progress.isGameUnlocked(game.id);
    const isAvailable = isUnlocked && game.status === "available";
    const totalLevels =
      ctx.levels.getTargetLevelCount(game.id) || game.targetLevelCount || 30;
    const summary = isAvailable
      ? ctx.progress.getGameSummary(game.id, totalLevels)
      : null;
    const node = Dom.el(
      "button",
      {
        className: [
          "map-node",
          summary?.completed ? "is-complete" : "",
        ]
          .filter(Boolean)
          .join(" "),
        attrs: {
          type: "button",
          "aria-disabled": !isAvailable ? "true" : null,
          "aria-label": game.title,
          title: game.title,
        },
        style: {
          "--node-x": `${game.mapPosition.x}%`,
          "--node-y": `${game.mapPosition.y}%`,
          "--node-color": game.color,
        },
        on: {
          click() {
            if (!isAvailable) {
              ctx.audio.play("locked");
              ctx.animations.wiggle(node);
              ctx.audio.speak("这条小路还在准备。");
              return;
            }

            ctx.audio.play("mapOpen");
            ctx.go(Constants.scenes.game, {
              gameId: game.id,
              level: summary?.lastLevel || 1,
            });
          },
        },
      },
      [
        Dom.el("span", { className: "map-node__icon", text: game.icon }),
        Dom.el("span", { className: "map-node__label", text: game.title }),
        summary
          ? Dom.el("span", {
              className: "map-node__badge",
              text: `${summary.completedCount}/${summary.totalLevels}`,
            })
          : null,
      ],
    );

    return node;
  }

  function mount(ctx) {
    const mapNodes = ForestAdventure.Data.Games.map((game) =>
      createMapNode(ctx, game),
    );

    const topBar = ForestAdventure.UI.topBar({
      title: "森林地图",
      onBack() {
        ctx.go(Constants.scenes.home);
      },
      actions: [ForestAdventure.UI.soundToggle(ctx)],
    });

    const map = Dom.el("div", { className: "world-map" }, [
      Dom.el("div", { className: "forest-layer" }),
      Dom.el("div", { className: "hill-line" }),
      Dom.el("div", { className: "map-path" }),
      mapNodes,
    ]);

    ctx.scene.replaceChildren(topBar, map);
    ctx.audio.startAmbience("map");
    ctx.audio.play("page");
    ctx.audio.speak("这是森林地图。");
  }

  ForestAdventure.Scenes = ForestAdventure.Scenes || {};
  ForestAdventure.Scenes.MapScene = {
    mount,
  };
})(window);
