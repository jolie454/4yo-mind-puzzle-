(function initSpotDifferenceLevels(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants } = ForestAdventure;
  const visualItems = ForestAdventure.Data.ForestItems.visualItems;

  ForestAdventure.Data.LevelPacks = ForestAdventure.Data.LevelPacks || {};

  const seeds = [
    [["apple", "leaf-green", "carrot"], ["apple", "leaf-green", "berry-red"], 2, 1],
    [["flower-pink", "acorn-gold", "leaf-yellow"], ["flower-pink", "pinecone", "leaf-yellow"], 1, 1],
    [["star", "shell", "pebble"], ["star", "shell", "ball"], 2, 1],
    [["butterfly", "flower-yellow", "bee"], ["butterfly", "flower-yellow", "ladybug"], 2, 1],
    [["mushroom-red", "apple", "leaf-green"], ["mushroom-blue", "apple", "leaf-green"], 0, 1],
    [["acorn-gold", "pinecone", "chestnut"], ["acorn-gold", "pinecone", "star"], 2, 1],
    [["apple", "leaf-green", "carrot", "berry-red"], ["apple", "leaf-yellow", "carrot", "berry-red"], 1, 2],
    [["flower-pink", "flower-lilac", "bee", "shell"], ["flower-pink", "flower-lilac", "bee", "pebble"], 3, 2],
    [["ball", "bone", "paw-print", "star"], ["ball", "bone", "honey-pot", "star"], 2, 2],
    [["leaf-red", "mushroom-red", "acorn-gold", "pinecone"], ["leaf-red", "mushroom-blue", "acorn-gold", "pinecone"], 1, 2],
    [["apple", "carrot", "berry-blue", "leaf-green"], ["apple", "carrot", "berry-red", "leaf-green"], 2, 2],
    [["bee", "butterfly", "ladybug", "flower-yellow"], ["bee", "butterfly", "shell", "flower-yellow"], 2, 2],
    [["star", "shell", "pebble", "chestnut", "leaf-yellow"], ["star", "shell", "pebble", "pinecone", "leaf-yellow"], 3, 3],
    [["flower-pink", "leaf-green", "apple", "bone", "ball"], ["flower-pink", "leaf-green", "apple", "bone", "paw-print"], 4, 3],
    [["mushroom-red", "mushroom-blue", "berry-red", "berry-blue", "carrot"], ["mushroom-red", "mushroom-blue", "berry-red", "berry-blue", "honey-pot"], 4, 3],
    [["acorn-gold", "pinecone", "chestnut", "leaf-red", "star"], ["acorn-gold", "pinecone", "chestnut", "flower-lilac", "star"], 3, 3],
    [["bee", "flower-yellow", "ladybug", "shell", "pebble"], ["bee", "flower-yellow", "ladybug", "shell", "star"], 4, 3],
    [["apple", "ball", "bone", "leaf-green", "flower-pink"], ["apple", "ball", "bone", "leaf-green", "flower-lilac"], 4, 3],
    [["apple", "leaf-green", "carrot", "berry-red", "star", "shell"], ["apple", "leaf-green", "carrot", "berry-red", "star", "pebble"], 5, 4],
    [["flower-pink", "bee", "leaf-yellow", "acorn-gold", "ball", "bone"], ["flower-pink", "bee", "leaf-yellow", "pinecone", "ball", "bone"], 3, 4],
    [["mushroom-red", "apple", "leaf-green", "star", "shell", "butterfly"], ["mushroom-red", "apple", "leaf-red", "star", "shell", "butterfly"], 2, 4],
    [["berry-blue", "carrot", "honey-pot", "paw-print", "bone", "ball"], ["berry-blue", "carrot", "honey-pot", "paw-print", "bone", "apple"], 5, 4],
    [["acorn-gold", "pinecone", "chestnut", "flower-yellow", "bee", "ladybug"], ["acorn-gold", "pinecone", "chestnut", "flower-yellow", "bee", "butterfly"], 5, 4],
    [["leaf-green", "leaf-yellow", "leaf-red", "flower-pink", "flower-lilac", "flower-yellow"], ["leaf-green", "leaf-yellow", "leaf-red", "flower-pink", "flower-lilac", "star"], 5, 4],
    [["apple", "carrot", "berry-red", "mushroom-red", "leaf-green", "flower-pink"], ["apple", "carrot", "berry-red", "mushroom-blue", "leaf-green", "flower-pink"], 3, 5],
    [["star", "shell", "pebble", "ball", "bone", "paw-print"], ["star", "shell", "pebble", "ball", "bone", "honey-pot"], 5, 5],
    [["bee", "butterfly", "ladybug", "flower-yellow", "leaf-yellow", "acorn-gold"], ["bee", "butterfly", "ladybug", "flower-yellow", "leaf-red", "acorn-gold"], 4, 5],
    [["apple", "ball", "ladybug", "berry-blue", "pebble", "chestnut"], ["apple", "ball", "ladybug", "berry-blue", "shell", "chestnut"], 4, 5],
    [["leaf-green", "mushroom-red", "flower-pink", "acorn-gold", "star", "bee"], ["leaf-green", "mushroom-red", "flower-pink", "pinecone", "star", "bee"], 3, 6],
    [["carrot", "bone", "honey-pot", "paw-print", "butterfly", "shell"], ["carrot", "bone", "honey-pot", "paw-print", "butterfly", "pebble"], 5, 6],
  ];

  const levels = seeds.map(([leftItems, rightItems, answerIndex, difficulty], index) => ({
    level: index + 1,
    difficulty,
    leftItems,
    rightItems,
    answerIndex,
    answer: rightItems[answerIndex],
    answerChoices: rightItems,
    sequence: [...leftItems, ...rightItems],
    helper: rightItems.length <= 4 ? "看看两边，点右边不一样的地方。" : "慢慢看，右边有一个地方变了。",
  }));

  ForestAdventure.Data.LevelPacks[Constants.gameIds.spotDifference] = {
    schemaVersion: 1,
    gameId: Constants.gameIds.spotDifference,
    title: "找不同",
    targetLevelCount: 30,
    estimatedSeconds: 100,
    difficultyBands: [
      { levels: [1, 6], name: "三个物品", focus: "明显差异" },
      { levels: [7, 12], name: "四个物品", focus: "观察位置" },
      { levels: [13, 18], name: "五个物品", focus: "比较细节" },
      { levels: [19, 24], name: "六个物品", focus: "更长观察" },
      { levels: [25, 30], name: "小观察家", focus: "相近物品差异" },
    ],
    levelShape: {
      level: "number",
      difficulty: "number",
      leftItems: "left scene item ids",
      rightItems: "right scene item ids",
      answerIndex: "changed item index on the right",
      answer: "right-side changed item id",
      helper: "short spoken hint",
    },
    visualItems,
    levels,
  };
})(window);
