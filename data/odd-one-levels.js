(function initOddOneLevels(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants } = ForestAdventure;
  const visualItems = ForestAdventure.Data.ForestItems.visualItems;

  ForestAdventure.Data.LevelPacks = ForestAdventure.Data.LevelPacks || {};

  const seeds = [
    [["apple", "apple", "apple", "leaf-green"], "leaf-green", 1, "找一个和苹果不一样的。"],
    [["leaf-green", "leaf-green", "leaf-green", "carrot"], "carrot", 1, "哪一个不是叶子？"],
    [["flower-pink", "flower-pink", "flower-pink", "acorn-gold"], "acorn-gold", 1, "小花里混进了谁？"],
    [["star", "star", "star", "pebble"], "pebble", 1, "星星里有一个不一样。"],
    [["berry-red", "berry-red", "berry-red", "butterfly"], "butterfly", 1, "浆果旁边谁不一样？"],
    [["pinecone", "pinecone", "pinecone", "apple"], "apple", 1, "松果队伍里有一个不一样。"],
    [["mushroom-red", "mushroom-red", "mushroom-blue", "mushroom-red"], "mushroom-blue", 2, "都是蘑菇，颜色哪里不同？"],
    [["leaf-yellow", "leaf-yellow", "leaf-red", "leaf-yellow"], "leaf-red", 2, "都是叶子，找颜色不同的。"],
    [["flower-lilac", "flower-pink", "flower-lilac", "flower-lilac"], "flower-pink", 2, "都是小花，哪朵颜色不同？"],
    [["berry-blue", "berry-blue", "berry-red", "berry-blue"], "berry-red", 2, "蓝浆果里有一个红浆果。"],
    [["shell", "shell", "star", "shell", "shell"], "star", 2, "贝壳里有一个尖尖的。"],
    [["ball", "ball", "apple", "ball", "ball"], "apple", 2, "小球里混进了一个水果。"],
    [["carrot", "bone", "carrot", "carrot", "carrot"], "bone", 3, "长长的里面，哪个不是吃的？"],
    [["bee", "bee", "butterfly", "bee", "bee"], "butterfly", 3, "小蜜蜂里谁翅膀样子不一样？"],
    [["acorn-gold", "acorn-gold", "chestnut", "acorn-gold", "acorn-gold"], "chestnut", 3, "果果里有一个形状不一样。"],
    [["pebble", "pebble", "shell", "pebble", "pebble"], "shell", 3, "小石头里谁不一样？"],
    [["flower-yellow", "flower-yellow", "flower-yellow", "star", "flower-yellow"], "star", 3, "小花里有一个星星。"],
    [["leaf-green", "leaf-green", "leaf-yellow", "leaf-green", "leaf-green"], "leaf-yellow", 3, "绿叶里有一片黄叶。"],
    [["apple", "berry-red", "berry-blue", "carrot", "bone"], "bone", 4, "这些大多能吃，哪个不是小点心？"],
    [["leaf-green", "leaf-red", "leaf-yellow", "flower-pink", "leaf-green"], "flower-pink", 4, "这些大多是叶子，谁不是？"],
    [["acorn-gold", "pinecone", "chestnut", "star", "acorn-gold"], "star", 4, "果果中间谁不属于这里？"],
    [["butterfly", "bee", "ladybug", "shell", "bee"], "shell", 4, "小虫朋友里谁不一样？"],
    [["shell", "star", "pebble", "carrot", "star"], "carrot", 4, "小宝贝里混进了能吃的。"],
    [["ball", "apple", "berry-red", "ladybug", "bone"], "bone", 4, "这些大多圆圆的，谁长长的？"],
    [["carrot", "bone", "leaf-yellow", "leaf-green", "ball"], "ball", 5, "这些大多长长的，谁是圆圆的？"],
    [["mushroom-red", "apple", "honey-pot", "berry-blue", "pebble"], "pebble", 5, "这些大多是小点心，谁不是？"],
    [["flower-pink", "flower-lilac", "flower-yellow", "leaf-red", "flower-pink"], "leaf-red", 5, "小花里有一片叶子。"],
    [["bee", "butterfly", "ladybug", "paw-print", "bee"], "paw-print", 5, "小虫旁边有一个脚印。"],
    [["star", "shell", "pebble", "chestnut", "shell"], "chestnut", 6, "小宝贝里有一个果果。"],
    [["apple", "ball", "berry-red", "ladybug", "leaf-green"], "leaf-green", 6, "圆圆的队伍里，谁不是圆圆的？"],
  ];

  const levels = seeds.map(([items, answer, difficulty, helper], index) => ({
    level: index + 1,
    difficulty,
    items,
    answer,
    answerChoices: items,
    sequence: items,
    helper,
  }));

  ForestAdventure.Data.LevelPacks[Constants.gameIds.oddOne] = {
    schemaVersion: 1,
    gameId: Constants.gameIds.oddOne,
    title: "谁不一样",
    targetLevelCount: 30,
    estimatedSeconds: 90,
    difficultyBands: [
      { levels: [1, 6], name: "很明显", focus: "找不同类别" },
      { levels: [7, 12], name: "看颜色", focus: "同类物品里找颜色差异" },
      { levels: [13, 18], name: "看形状", focus: "比较形状和细节" },
      { levels: [19, 24], name: "想一想", focus: "用类别推理" },
      { levels: [25, 30], name: "小侦探", focus: "综合类别、形状和用途" },
    ],
    levelShape: {
      level: "number",
      difficulty: "number",
      items: "displayed item ids",
      answer: "odd item id",
      helper: "short spoken hint",
    },
    visualItems,
    levels,
  };
})(window);
