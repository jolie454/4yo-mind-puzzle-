(function initSceneManager(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom } = ForestAdventure;

  function createSceneManager(dependencies) {
    const scenes = new Map();
    let activeSceneName = "";
    let cleanupActiveScene = null;

    function register(name, scene) {
      if (!name || typeof scene?.mount !== "function") {
        throw new Error("Scene must have a name and mount(ctx) function.");
      }

      scenes.set(name, scene);
    }

    function go(name, params) {
      const scene = scenes.get(name);

      if (!scene) {
        throw new Error(`Scene not registered: ${name}`);
      }

      if (typeof cleanupActiveScene === "function") {
        cleanupActiveScene();
        cleanupActiveScene = null;
      }

      const sceneNode = Dom.el("section", {
        className: `scene scene--${name}`,
        attrs: {
          "data-scene": name,
        },
      });

      dependencies.root.replaceChildren(sceneNode);

      const ctx = {
        ...dependencies,
        go,
        params: params || {},
        scene: sceneNode,
      };

      const cleanup = scene.mount(ctx);
      cleanupActiveScene = typeof cleanup === "function" ? cleanup : null;
      activeSceneName = name;

      dependencies.progress.setCurrentScene(name, params || {});
      dependencies.animations.sceneEnter(sceneNode);
      dependencies.bus.emit(Constants.events.sceneChanged, {
        name,
        params: params || {},
      });
    }

    function getActiveSceneName() {
      return activeSceneName;
    }

    return {
      getActiveSceneName,
      go,
      register,
    };
  }

  ForestAdventure.SceneManager = {
    create: createSceneManager,
  };
})(window);
