(function initPuzzleLevels(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants } = ForestAdventure;
  const visualItems = ForestAdventure.Data.ForestItems.visualItems;

  ForestAdventure.Data.LevelPacks = ForestAdventure.Data.LevelPacks || {};

  const seeds = [
    [2, ["apple", "leaf-green", "carrot", "leaf-green"], 2, ["carrot", "berry-red"], 1],
    [2, ["flower-pink", "acorn-gold", "flower-pink", "pinecone"], 1, ["acorn-gold", "apple"], 1],
    [2, ["star", "shell", "pebble", "shell"], 0, ["star", "leaf-yellow"], 1],
    [2, ["mushroom-red", "leaf-yellow", "mushroom-red", "berry-red"], 3, ["berry-red", "flower-lilac"], 1],
    [2, ["butterfly", "flower-pink", "bee", "flower-pink"], 2, ["bee", "bone"], 1],
    [2, ["ball", "bone", "ball", "paw-print"], 1, ["bone", "shell"], 1],
    [2, ["apple", "apple", "leaf-red", "leaf-red"], 0, ["apple", "pinecone", "star"], 2],
    [2, ["flower-yellow", "bee", "flower-yellow", "ladybug"], 3, ["ladybug", "berry-blue", "shell"], 2],
    [2, ["acorn-gold", "pinecone", "chestnut", "pinecone"], 2, ["chestnut", "carrot", "leaf-green"], 2],
    [2, ["shell", "star", "pebble", "star"], 1, ["star", "mushroom-blue", "apple"], 2],
    [3, ["apple", "leaf-green", "apple", "carrot", "leaf-green", "carrot"], 4, ["leaf-green", "star", "bone"], 3],
    [3, ["flower-pink", "bee", "flower-pink", "flower-lilac", "bee", "flower-lilac"], 3, ["flower-lilac", "pebble", "apple"], 3],
    [3, ["acorn-gold", "leaf-yellow", "pinecone", "acorn-gold", "leaf-yellow", "pinecone"], 5, ["pinecone", "berry-red", "shell"], 3],
    [3, ["ball", "bone", "paw-print", "ball", "bone", "paw-print"], 0, ["ball", "flower-yellow", "chestnut"], 3],
    [3, ["star", "shell", "pebble", "star", "shell", "pebble"], 2, ["pebble", "leaf-red", "bee"], 3],
    [3, ["mushroom-red", "mushroom-blue", "leaf-green", "mushroom-red", "mushroom-blue", "leaf-green"], 1, ["mushroom-blue", "bone", "flower-pink"], 3],
    [3, ["apple", "carrot", "berry-red", "honey-pot", "apple", "carrot"], 3, ["honey-pot", "star", "shell", "leaf-yellow"], 4],
    [3, ["leaf-green", "flower-yellow", "leaf-red", "flower-yellow", "leaf-green", "flower-lilac"], 5, ["flower-lilac", "pinecone", "ball", "apple"], 4],
    [3, ["bee", "butterfly", "ladybug", "bee", "butterfly", "ladybug"], 4, ["butterfly", "bone", "pebble", "carrot"], 4],
    [3, ["shell", "star", "pebble", "chestnut", "shell", "star"], 3, ["chestnut", "leaf-red", "apple", "bone"], 4],
    [3, ["apple", "leaf-green", "flower-pink", "apple", "leaf-green", "flower-pink", "apple", "leaf-green", "flower-pink"], 7, ["leaf-green", "star", "bone", "shell"], 5],
    [3, ["acorn-gold", "pinecone", "chestnut", "acorn-gold", "pinecone", "chestnut", "acorn-gold", "pinecone", "chestnut"], 8, ["chestnut", "apple", "ball", "flower-yellow"], 5],
    [3, ["bee", "flower-pink", "leaf-yellow", "bee", "flower-pink", "leaf-yellow", "bee", "flower-pink", "leaf-yellow"], 6, ["bee", "pebble", "bone", "honey-pot"], 5],
    [3, ["star", "shell", "pebble", "star", "shell", "pebble", "star", "shell", "pebble"], 2, ["pebble", "carrot", "leaf-red", "mushroom-blue"], 5],
    [3, ["apple", "carrot", "berry-blue", "honey-pot", "mushroom-red", "apple", "carrot", "berry-blue", "honey-pot"], 4, ["mushroom-red", "leaf-green", "star", "bone"], 6],
    [3, ["leaf-green", "leaf-yellow", "leaf-red", "flower-pink", "flower-lilac", "leaf-green", "leaf-yellow", "leaf-red", "flower-pink"], 4, ["flower-lilac", "apple", "shell", "bee"], 6],
    [3, ["acorn-gold", "pinecone", "chestnut", "star", "shell", "acorn-gold", "pinecone", "chestnut", "star"], 4, ["shell", "ball", "carrot", "ladybug"], 6],
    [3, ["bee", "butterfly", "ladybug", "ball", "bone", "bee", "butterfly", "ladybug", "ball"], 4, ["bone", "shell", "leaf-red", "apple"], 6],
    [3, ["mushroom-red", "leaf-green", "flower-yellow", "acorn-gold", "berry-red", "mushroom-blue", "leaf-yellow", "flower-lilac", "pinecone"], 7, ["flower-lilac", "star", "bone", "ball"], 6],
    [3, ["apple", "shell", "bee", "carrot", "star", "butterfly", "berry-blue", "pebble", "honey-pot"], 8, ["honey-pot", "leaf-green", "pinecone", "bone"], 6],
  ];

  const levels = seeds.map(([columns, cells, missingIndex, answerChoices, difficulty], index) => ({
    level: index + 1,
    difficulty,
    columns,
    cells,
    missingIndex,
    answer: cells[missingIndex],
    answerChoices,
    sequence: cells,
    helper: columns === 2 ? "看空空的位置，找能拼回去的一块。" : "仔细看图案，找缺掉的那一块。",
  }));

  ForestAdventure.Data.LevelPacks[Constants.gameIds.puzzle] = {
    schemaVersion: 1,
    gameId: Constants.gameIds.puzzle,
    title: "拼一拼",
    targetLevelCount: 30,
    estimatedSeconds: 100,
    difficultyBands: [
      { levels: [1, 6], name: "四块图", focus: "补上明显缺块" },
      { levels: [7, 10], name: "多选项", focus: "在三个选项中选择" },
      { levels: [11, 20], name: "六块图", focus: "观察重复图案" },
      { levels: [21, 24], name: "九块图", focus: "更大拼图" },
      { levels: [25, 30], name: "小拼图家", focus: "复杂图案推理" },
    ],
    levelShape: {
      level: "number",
      difficulty: "number",
      columns: "grid columns",
      cells: "full puzzle cell item ids",
      missingIndex: "index of empty cell",
      answer: "missing item id",
      answerChoices: "piece choices",
      helper: "short spoken hint",
    },
    visualItems,
    levels,
  };
})(window);
