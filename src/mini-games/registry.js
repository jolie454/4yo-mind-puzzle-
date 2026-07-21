(function initMiniGameRegistry(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const registry = new Map();

  function register(gameDefinition) {
    if (!gameDefinition?.id || typeof gameDefinition.mount !== "function") {
      throw new Error("Mini game must provide id and mount(ctx, options).");
    }

    registry.set(gameDefinition.id, gameDefinition);
  }

  function get(gameId) {
    return registry.get(gameId) || null;
  }

  function list() {
    return Array.from(registry.values());
  }

  ForestAdventure.MiniGames = {
    get,
    list,
    register,
  };
})(window);
