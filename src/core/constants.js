(function initConstants(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});

  ForestAdventure.Constants = Object.freeze({
    appId: "forest-adventure-kids",
    appName: "森林小冒险",
    saveKey: "forest-adventure-save-v1",
    scenes: Object.freeze({
      home: "home",
      map: "map",
      game: "game",
    }),
    gameIds: Object.freeze({
      pattern: "pattern",
      sorting: "sorting",
      spotDifference: "spot-difference",
      puzzle: "puzzle",
      homes: "homes",
      oddOne: "odd-one",
      nextEvent: "next-event",
    }),
    events: Object.freeze({
      sceneChanged: "scene:changed",
      levelStarted: "level:started",
      levelCompleted: "level:completed",
      settingChanged: "setting:changed",
    }),
    levelState: Object.freeze({
      locked: "locked",
      ready: "ready",
      completed: "completed",
    }),
  });
})(window);
