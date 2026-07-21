(function initApp(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants } = ForestAdventure;

  function boot() {
    const root = document.getElementById("app");
    const bus = ForestAdventure.EventBus.create();
    const progress = ForestAdventure.Progress.create();
    const audio = ForestAdventure.AudioManager.create({ progress, bus });
    const animations = ForestAdventure.AnimationManager.create({ progress });
    const scenes = ForestAdventure.SceneManager.create({
      animations,
      audio,
      bus,
      levels: ForestAdventure.LevelLoader,
      progress,
      root,
    });

    scenes.register(Constants.scenes.home, ForestAdventure.Scenes.HomeScene);
    scenes.register(Constants.scenes.map, ForestAdventure.Scenes.MapScene);
    scenes.register(Constants.scenes.game, ForestAdventure.Scenes.GameScene);

    ForestAdventure.app = {
      animations,
      audio,
      bus,
      levels: ForestAdventure.LevelLoader,
      progress,
      root,
      scenes,
    };
    animations.syncMotionPreference();

    global.addEventListener("pointerdown", audio.unlock, { once: true });

    scenes.go(Constants.scenes.home);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})(window);
