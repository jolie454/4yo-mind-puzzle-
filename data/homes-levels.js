(function initHomesLevels(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants } = ForestAdventure;

  ForestAdventure.Data = ForestAdventure.Data || {};
  ForestAdventure.Data.LevelPacks = ForestAdventure.Data.LevelPacks || {};

  const visualItems = {
    rabbit: {
      type: "character",
      label: "兔子",
      characterId: "rabbit",
      color: "#ffe7ec",
    },
    bear: {
      type: "character",
      label: "小熊",
      characterId: "bear",
      color: "#f4cf9d",
    },
    dog: {
      type: "character",
      label: "小狗",
      characterId: "dog",
      color: "#f7e1b5",
    },
    squirrel: {
      type: "character",
      label: "松鼠",
      characterId: "squirrel",
      color: "#ffd2a5",
    },
    carrot: {
      type: "clue",
      label: "胡萝卜",
      family: "carrot",
      color: "#ef9350",
      accent: "#79b477",
    },
    "long-ear": {
      type: "clue",
      label: "长耳朵",
      family: "ear",
      color: "#ffe1e8",
      accent: "#e88fa0",
    },
    "pink-flower": {
      type: "clue",
      label: "粉小花",
      family: "flower",
      color: "#f2a6b5",
      accent: "#f7c86d",
    },
    "honey-pot": {
      type: "clue",
      label: "蜂蜜罐",
      family: "honey",
      color: "#f7c86d",
      accent: "#9a6a3a",
    },
    "paw-print": {
      type: "clue",
      label: "大脚印",
      family: "paw",
      color: "#c98d5e",
      accent: "#6f543c",
    },
    "berry-bowl": {
      type: "clue",
      label: "浆果碗",
      family: "bowl",
      color: "#df7d8c",
      accent: "#79bfd0",
    },
    bone: {
      type: "clue",
      label: "骨头",
      family: "bone",
      color: "#fff4df",
      accent: "#8f6244",
    },
    ball: {
      type: "clue",
      label: "小球",
      family: "ball",
      color: "#79bfd0",
      accent: "#f7c86d",
    },
    "blue-collar": {
      type: "clue",
      label: "蓝项圈",
      family: "collar",
      color: "#79bfd0",
      accent: "#f7c86d",
    },
    acorn: {
      type: "clue",
      label: "橡果",
      family: "acorn",
      color: "#b98558",
      accent: "#745638",
    },
    pinecone: {
      type: "clue",
      label: "松果",
      family: "pinecone",
      color: "#9a6a3a",
      accent: "#d7a66a",
    },
    "green-leaf": {
      type: "clue",
      label: "绿叶",
      family: "leaf",
      color: "#79b477",
      accent: "#54795f",
    },
  };

  function seedHouse(style, resident, clueIds) {
    return {
      clueIds,
      resident,
      style,
    };
  }

  const levelSeeds = [
    {
      difficulty: 1,
      targetIndex: 0,
      houses: [
        seedHouse("mint", "rabbit", ["carrot"]),
        seedHouse("honey", "bear", ["honey-pot"]),
      ],
      helper: "有胡萝卜的小屋，谁住在这里？",
    },
    {
      difficulty: 1,
      targetIndex: 0,
      houses: [
        seedHouse("water", "dog", ["bone"]),
        seedHouse("leaf", "squirrel", ["acorn"]),
      ],
      helper: "小屋里有骨头，想一想是谁的家。",
    },
    {
      difficulty: 1,
      targetIndex: 1,
      houses: [
        seedHouse("berry", "rabbit", ["long-ear"]),
        seedHouse("honey", "bear", ["honey-pot"]),
      ],
      helper: "有蜂蜜罐的小屋，谁最喜欢？",
    },
    {
      difficulty: 1,
      targetIndex: 0,
      houses: [
        seedHouse("leaf", "squirrel", ["acorn"]),
        seedHouse("water", "dog", ["ball"]),
      ],
      helper: "看到橡果，找找是哪位小伙伴。",
    },
    {
      difficulty: 1,
      targetIndex: 1,
      houses: [
        seedHouse("mint", "rabbit", ["pink-flower"]),
        seedHouse("water", "dog", ["ball"]),
      ],
      helper: "有小球的小屋，谁会住进去？",
    },
    {
      difficulty: 1,
      targetIndex: 0,
      houses: [
        seedHouse("clay", "bear", ["paw-print"]),
        seedHouse("leaf", "squirrel", ["green-leaf"]),
      ],
      helper: "大脚印在门口，猜猜是谁的家。",
    },
    {
      difficulty: 2,
      targetIndex: 1,
      houses: [
        seedHouse("mint", "rabbit", ["carrot"]),
        seedHouse("honey", "bear", ["honey-pot"]),
        seedHouse("water", "dog", ["bone"]),
      ],
      helper: "三间小屋里，带蜂蜜的是谁的？",
    },
    {
      difficulty: 2,
      targetIndex: 1,
      houses: [
        seedHouse("leaf", "squirrel", ["pinecone"]),
        seedHouse("berry", "rabbit", ["long-ear"]),
        seedHouse("water", "dog", ["ball"]),
      ],
      helper: "找长耳朵的小屋。",
    },
    {
      difficulty: 2,
      targetIndex: 1,
      houses: [
        seedHouse("water", "dog", ["blue-collar"]),
        seedHouse("leaf", "squirrel", ["green-leaf"]),
        seedHouse("clay", "bear", ["paw-print"]),
      ],
      helper: "小屋上有绿叶，谁会住那里？",
    },
    {
      difficulty: 2,
      targetIndex: 2,
      houses: [
        seedHouse("mint", "rabbit", ["pink-flower"]),
        seedHouse("leaf", "squirrel", ["pinecone"]),
        seedHouse("honey", "bear", ["honey-pot"]),
      ],
      helper: "蜂蜜罐在一间小屋里。",
    },
    {
      difficulty: 2,
      targetIndex: 0,
      houses: [
        seedHouse("water", "dog", ["bone", "ball"]),
        seedHouse("mint", "rabbit", ["carrot"]),
        seedHouse("clay", "bear", ["paw-print"]),
      ],
      helper: "又有骨头又有小球，谁住这里？",
    },
    {
      difficulty: 2,
      targetIndex: 0,
      houses: [
        seedHouse("leaf", "squirrel", ["acorn", "pinecone"]),
        seedHouse("water", "dog", ["blue-collar"]),
        seedHouse("berry", "rabbit", ["long-ear"]),
      ],
      helper: "橡果和松果在同一间小屋。",
    },
    {
      difficulty: 3,
      targetIndex: 0,
      houses: [
        seedHouse("mint", "rabbit", ["carrot", "long-ear"]),
        seedHouse("honey", "bear", ["honey-pot", "paw-print"]),
        seedHouse("water", "dog", ["bone", "ball"]),
      ],
      helper: "胡萝卜和长耳朵在一起。",
    },
    {
      difficulty: 3,
      targetIndex: 2,
      houses: [
        seedHouse("leaf", "squirrel", ["acorn", "green-leaf"]),
        seedHouse("honey", "bear", ["honey-pot", "berry-bowl"]),
        seedHouse("water", "dog", ["ball", "blue-collar"]),
      ],
      helper: "小球和蓝项圈在同一间小屋。",
    },
    {
      difficulty: 3,
      targetIndex: 2,
      houses: [
        seedHouse("clay", "bear", ["paw-print", "honey-pot"]),
        seedHouse("berry", "rabbit", ["pink-flower", "carrot"]),
        seedHouse("leaf", "squirrel", ["pinecone", "acorn"]),
      ],
      helper: "松果和橡果放在一起。",
    },
    {
      difficulty: 3,
      targetIndex: 1,
      houses: [
        seedHouse("water", "dog", ["bone", "blue-collar"]),
        seedHouse("clay", "bear", ["berry-bowl", "paw-print"]),
        seedHouse("mint", "rabbit", ["long-ear", "pink-flower"]),
      ],
      helper: "浆果碗旁边有大脚印。",
    },
    {
      difficulty: 3,
      targetIndex: 0,
      houses: [
        seedHouse("berry", "rabbit", ["carrot", "pink-flower"]),
        seedHouse("leaf", "squirrel", ["green-leaf", "pinecone"]),
        seedHouse("water", "dog", ["ball", "bone"]),
      ],
      helper: "胡萝卜旁边有粉小花。",
    },
    {
      difficulty: 3,
      targetIndex: 1,
      houses: [
        seedHouse("honey", "bear", ["honey-pot", "berry-bowl"]),
        seedHouse("water", "dog", ["blue-collar", "ball"]),
        seedHouse("leaf", "squirrel", ["acorn", "green-leaf"]),
      ],
      helper: "蓝项圈和小球在一间屋。",
    },
    {
      difficulty: 4,
      targetIndex: 3,
      houses: [
        seedHouse("mint", "rabbit", ["carrot", "long-ear"]),
        seedHouse("honey", "bear", ["honey-pot", "paw-print"]),
        seedHouse("water", "dog", ["bone", "blue-collar"]),
        seedHouse("leaf", "squirrel", ["acorn", "green-leaf"]),
      ],
      helper: "四间小屋里，橡果和绿叶在哪位朋友家？",
    },
    {
      difficulty: 4,
      targetIndex: 1,
      houses: [
        seedHouse("water", "dog", ["ball", "blue-collar"]),
        seedHouse("clay", "bear", ["paw-print", "honey-pot"]),
        seedHouse("berry", "rabbit", ["pink-flower", "long-ear"]),
        seedHouse("leaf", "squirrel", ["pinecone", "acorn"]),
      ],
      helper: "找有蜂蜜罐和大脚印的小屋。",
    },
    {
      difficulty: 4,
      targetIndex: 0,
      houses: [
        seedHouse("berry", "rabbit", ["carrot", "long-ear", "pink-flower"]),
        seedHouse("honey", "bear", ["honey-pot", "paw-print"]),
        seedHouse("leaf", "squirrel", ["green-leaf", "pinecone"]),
        seedHouse("water", "dog", ["bone", "ball"]),
      ],
      helper: "三个线索都在说长耳朵朋友。",
    },
    {
      difficulty: 4,
      targetIndex: 2,
      houses: [
        seedHouse("mint", "rabbit", ["long-ear", "carrot"]),
        seedHouse("leaf", "squirrel", ["acorn", "pinecone"]),
        seedHouse("water", "dog", ["bone", "ball", "blue-collar"]),
        seedHouse("clay", "bear", ["honey-pot", "paw-print"]),
      ],
      helper: "骨头、小球、蓝项圈在一起。",
    },
    {
      difficulty: 4,
      targetIndex: 3,
      houses: [
        seedHouse("honey", "bear", ["honey-pot", "berry-bowl"]),
        seedHouse("water", "dog", ["ball", "blue-collar"]),
        seedHouse("mint", "rabbit", ["pink-flower", "long-ear"]),
        seedHouse("leaf", "squirrel", ["acorn", "pinecone", "green-leaf"]),
      ],
      helper: "橡果、松果、绿叶都在同一间小屋。",
    },
    {
      difficulty: 4,
      targetIndex: 0,
      houses: [
        seedHouse("clay", "bear", ["honey-pot", "paw-print", "berry-bowl"]),
        seedHouse("berry", "rabbit", ["carrot", "pink-flower"]),
        seedHouse("water", "dog", ["bone", "blue-collar"]),
        seedHouse("leaf", "squirrel", ["green-leaf", "pinecone"]),
      ],
      helper: "蜂蜜、脚印、浆果碗在一起。",
    },
    {
      difficulty: 5,
      targetIndex: 1,
      houses: [
        seedHouse("leaf", "squirrel", ["green-leaf", "acorn"]),
        seedHouse("mint", "rabbit", ["long-ear", "carrot"]),
        seedHouse("clay", "bear", ["paw-print", "honey-pot"]),
        seedHouse("water", "dog", ["blue-collar", "ball"]),
      ],
      helper: "别被小屋颜色带跑，看看长耳朵和胡萝卜。",
    },
    {
      difficulty: 5,
      targetIndex: 3,
      houses: [
        seedHouse("berry", "rabbit", ["pink-flower", "carrot"]),
        seedHouse("honey", "bear", ["berry-bowl", "paw-print"]),
        seedHouse("leaf", "squirrel", ["pinecone", "green-leaf"]),
        seedHouse("water", "dog", ["bone", "blue-collar", "ball"]),
      ],
      helper: "三个线索都在说爱跑的小朋友。",
    },
    {
      difficulty: 5,
      targetIndex: 2,
      houses: [
        seedHouse("water", "dog", ["ball", "bone"]),
        seedHouse("mint", "rabbit", ["long-ear", "pink-flower"]),
        seedHouse("leaf", "squirrel", ["acorn", "green-leaf", "pinecone"]),
        seedHouse("clay", "bear", ["honey-pot", "paw-print"]),
      ],
      helper: "小屋里有橡果、绿叶和松果。",
    },
    {
      difficulty: 5,
      targetIndex: 1,
      houses: [
        seedHouse("leaf", "squirrel", ["pinecone", "acorn"]),
        seedHouse("clay", "bear", ["honey-pot", "paw-print", "berry-bowl"]),
        seedHouse("water", "dog", ["bone", "blue-collar"]),
        seedHouse("berry", "rabbit", ["carrot", "long-ear"]),
      ],
      helper: "蜂蜜、脚印、浆果碗，谁会喜欢？",
    },
    {
      difficulty: 6,
      targetIndex: 2,
      houses: [
        seedHouse("water", "dog", ["blue-collar", "ball"]),
        seedHouse("honey", "bear", ["honey-pot", "paw-print"]),
        seedHouse("berry", "rabbit", ["carrot", "long-ear", "pink-flower"]),
        seedHouse("leaf", "squirrel", ["green-leaf", "pinecone"]),
      ],
      helper: "看三个线索，胡萝卜、长耳朵、粉小花。",
    },
    {
      difficulty: 6,
      targetIndex: 3,
      houses: [
        seedHouse("mint", "rabbit", ["long-ear", "pink-flower"]),
        seedHouse("leaf", "squirrel", ["green-leaf", "acorn"]),
        seedHouse("clay", "bear", ["berry-bowl", "honey-pot"]),
        seedHouse("water", "dog", ["bone", "ball", "blue-collar"]),
      ],
      helper: "最后一间小屋有骨头、小球和蓝项圈。",
    },
  ];

  const levels = levelSeeds.map((seed, index) => {
    const houses = seed.houses.map((house, houseIndex) => ({
      ...house,
      id: `home-${index + 1}-${houseIndex + 1}`,
    }));
    const targetHouse = houses[seed.targetIndex];
    const answerChoices =
      seed.answerChoices ||
      Array.from(new Set(houses.map((house) => house.resident)));

    return {
      level: index + 1,
      difficulty: seed.difficulty,
      skill: seed.difficulty <= 2 ? "single-clue" : "multi-clue",
      houses,
      targetHouseId: targetHouse.id,
      answer: targetHouse.resident,
      answerChoices,
      sequence: targetHouse.clueIds,
      helper: seed.helper,
    };
  });

  ForestAdventure.Data.LevelPacks[Constants.gameIds.homes] = {
    schemaVersion: 1,
    gameId: Constants.gameIds.homes,
    title: "住哪间",
    targetLevelCount: 30,
    estimatedSeconds: 110,
    difficultyBands: [
      {
        levels: [1, 6],
        name: "一个线索",
        focus: "把明显物品和小伙伴配对",
      },
      {
        levels: [7, 12],
        name: "三间小屋",
        focus: "在多个房子里观察目标线索",
      },
      {
        levels: [13, 18],
        name: "两个线索",
        focus: "同时看两个图片线索",
      },
      {
        levels: [19, 24],
        name: "四间小屋",
        focus: "比较所有房子的线索",
      },
      {
        levels: [25, 30],
        name: "小侦探",
        focus: "用两到三个线索推理主人",
      },
    ],
    levelShape: {
      level: "number",
      difficulty: "number",
      houses: "array of house clue groups",
      targetHouseId: "house id",
      answerChoices: "array of character ids",
      answer: "character id",
      sequence: "target house clue ids",
      helper: "short spoken hint",
    },
    visualItems,
    levels,
  };
})(window);
