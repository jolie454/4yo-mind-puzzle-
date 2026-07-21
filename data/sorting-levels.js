(function initSortingLevels(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants } = ForestAdventure;
  const sharedItems = ForestAdventure.Data.ForestItems;
  const visualItems = sharedItems.visualItems;

  ForestAdventure.Data.LevelPacks = ForestAdventure.Data.LevelPacks || {};

  const seeds = [
    ["food", ["apple", "carrot"], ["leaf-green", "acorn-gold"], 1],
    ["leaf", ["leaf-green", "leaf-yellow"], ["apple", "pinecone"], 1],
    ["seed", ["acorn-gold", "pinecone"], ["flower-pink", "berry-red"], 1],
    ["flower", ["flower-pink", "flower-lilac"], ["carrot", "leaf-green"], 1],
    ["bug", ["butterfly", "ladybug"], ["apple", "shell"], 1],
    ["treasure", ["star", "shell"], ["mushroom-red", "leaf-yellow"], 1],
    ["food", ["berry-red", "mushroom-red"], ["flower-yellow", "pebble", "leaf-green"], 2],
    ["leaf", ["leaf-red", "leaf-green"], ["bee", "apple", "acorn-gold"], 2],
    ["seed", ["chestnut", "acorn-gold"], ["flower-lilac", "ball", "carrot"], 2],
    ["flower", ["flower-yellow", "flower-pink"], ["bone", "pinecone", "berry-blue"], 2],
    ["bug", ["bee", "butterfly"], ["star", "leaf-yellow", "carrot"], 2],
    ["treasure", ["pebble", "shell"], ["apple", "mushroom-blue", "flower-lilac"], 2],
    ["round", ["apple", "ball", "berry-red"], ["carrot", "bone", "leaf-green"], 3],
    ["long", ["carrot", "bone", "leaf-yellow"], ["apple", "pebble", "ball"], 3],
    ["food", ["apple", "carrot", "berry-blue"], ["shell", "leaf-red", "bee"], 3],
    ["leaf", ["leaf-green", "leaf-yellow", "leaf-red"], ["mushroom-red", "star", "ladybug"], 3],
    ["seed", ["acorn-gold", "pinecone", "chestnut"], ["flower-pink", "bone", "berry-red"], 3],
    ["flower", ["flower-pink", "flower-lilac", "flower-yellow"], ["apple", "pebble", "butterfly"], 3],
    ["bug", ["butterfly", "ladybug", "bee"], ["leaf-green", "shell", "carrot", "star"], 4],
    ["treasure", ["star", "shell", "pebble"], ["berry-blue", "pinecone", "flower-yellow", "bone"], 4],
    ["round", ["apple", "ball", "ladybug"], ["bone", "leaf-yellow", "carrot", "pinecone"], 4],
    ["long", ["carrot", "bone", "leaf-green"], ["ball", "apple", "star", "chestnut"], 4],
    ["food", ["honey-pot", "apple", "mushroom-blue"], ["shell", "bee", "leaf-red", "pebble"], 4],
    ["leaf", ["leaf-red", "leaf-green", "leaf-yellow"], ["flower-pink", "berry-red", "acorn-gold", "bone"], 4],
    ["seed", ["pinecone", "chestnut", "acorn-gold"], ["star", "apple", "bee", "flower-lilac", "ball"], 5],
    ["flower", ["flower-lilac", "flower-yellow", "flower-pink"], ["leaf-green", "shell", "carrot", "ladybug", "pebble"], 5],
    ["bug", ["bee", "butterfly", "ladybug"], ["flower-yellow", "bone", "apple", "leaf-red", "star"], 5],
    ["treasure", ["pebble", "shell", "star"], ["berry-blue", "leaf-yellow", "pinecone", "mushroom-red", "ball"], 5],
    ["round", ["apple", "ball", "berry-red", "ladybug"], ["carrot", "bone", "leaf-green", "shell", "pinecone"], 6],
    ["food", ["apple", "carrot", "berry-blue", "honey-pot"], ["pebble", "star", "leaf-red", "bone", "bee"], 6],
  ];

  function rotate(items, level) {
    const offset = level % items.length;
    return [...items.slice(offset), ...items.slice(0, offset)];
  }

  const levels = seeds.map(([groupId, targetItems, distractorItems, difficulty], index) => {
    const group = sharedItems.sortingGroups[groupId];
    const itemChoices = rotate([...targetItems, ...distractorItems], index + 1);

    return {
      level: index + 1,
      difficulty,
      groupId,
      groupLabel: group.label,
      groupIcon: group.icon,
      targetItems,
      distractorItems,
      itemChoices,
      answer: targetItems[0],
      answerChoices: itemChoices,
      sequence: targetItems,
      helper: difficulty < 3 ? group.helper : `${group.helper} 仔细看，每个都要找出来。`,
    };
  });

  ForestAdventure.Data.LevelPacks[Constants.gameIds.sorting] = {
    schemaVersion: 1,
    gameId: Constants.gameIds.sorting,
    title: "分一分",
    targetLevelCount: 30,
    estimatedSeconds: 90,
    difficultyBands: [
      { levels: [1, 6], name: "两个目标", focus: "找出同一类的两个物品" },
      { levels: [7, 12], name: "多一点", focus: "在三个干扰项里分类" },
      { levels: [13, 18], name: "三个目标", focus: "连续点击同一类物品" },
      { levels: [19, 24], name: "更多干扰", focus: "保持注意力完成分类" },
      { levels: [25, 30], name: "小整理家", focus: "四个目标或复杂分类" },
    ],
    levelShape: {
      level: "number",
      difficulty: "number",
      groupId: "sorting group id",
      targetItems: "items that belong in the basket",
      distractorItems: "items that should stay outside",
      itemChoices: "clickable item ids",
      helper: "short spoken hint",
    },
    visualItems,
    levels,
  };
})(window);
