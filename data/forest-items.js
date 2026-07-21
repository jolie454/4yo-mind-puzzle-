(function initForestItems(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});

  ForestAdventure.Data = ForestAdventure.Data || {};

  const visualItems = {
    apple: {
      label: "苹果",
      family: "apple",
      color: "#df7d8c",
      accent: "#79b477",
      groups: ["food", "round"],
    },
    carrot: {
      label: "胡萝卜",
      family: "carrot",
      color: "#ef9350",
      accent: "#79b477",
      groups: ["food", "long"],
    },
    "berry-red": {
      label: "红浆果",
      family: "berry",
      color: "#df7d8c",
      accent: "#79b477",
      groups: ["food", "round"],
    },
    "berry-blue": {
      label: "蓝浆果",
      family: "berry",
      color: "#79bfd0",
      accent: "#79b477",
      groups: ["food", "round"],
    },
    "mushroom-red": {
      label: "红蘑菇",
      family: "mushroom",
      color: "#df7d8c",
      accent: "#fff9ef",
      groups: ["food", "forest"],
    },
    "mushroom-blue": {
      label: "蓝蘑菇",
      family: "mushroom",
      color: "#79bfd0",
      accent: "#fff9ef",
      groups: ["food", "forest"],
    },
    "leaf-green": {
      label: "绿叶",
      family: "leaf",
      color: "#79b477",
      accent: "#54795f",
      groups: ["leaf", "forest"],
    },
    "leaf-yellow": {
      label: "黄叶",
      family: "leaf",
      color: "#f7c86d",
      accent: "#c7825d",
      groups: ["leaf", "forest"],
    },
    "leaf-red": {
      label: "红叶",
      family: "leaf",
      color: "#df7d8c",
      accent: "#9d5964",
      groups: ["leaf", "forest"],
    },
    "flower-pink": {
      label: "粉小花",
      family: "flower",
      color: "#f2a6b5",
      accent: "#f7c86d",
      groups: ["flower", "round"],
    },
    "flower-lilac": {
      label: "紫小花",
      family: "flower",
      color: "#b9addf",
      accent: "#f7c86d",
      groups: ["flower", "round"],
    },
    "flower-yellow": {
      label: "黄小花",
      family: "flower",
      color: "#f7c86d",
      accent: "#c7825d",
      groups: ["flower", "round"],
    },
    "acorn-gold": {
      label: "橡果",
      family: "acorn",
      color: "#b98558",
      accent: "#745638",
      groups: ["seed", "forest"],
    },
    pinecone: {
      label: "松果",
      family: "pinecone",
      color: "#9a6a3a",
      accent: "#d7a66a",
      groups: ["seed", "forest"],
    },
    chestnut: {
      label: "栗子",
      family: "chestnut",
      color: "#8f6244",
      accent: "#f3d2a6",
      groups: ["seed", "round"],
    },
    butterfly: {
      label: "蝴蝶",
      family: "butterfly",
      color: "#b9addf",
      accent: "#f7c86d",
      groups: ["bug", "wing"],
    },
    ladybug: {
      label: "瓢虫",
      family: "ladybug",
      color: "#df7d8c",
      accent: "#33413b",
      groups: ["bug", "round"],
    },
    bee: {
      label: "小蜜蜂",
      family: "bee",
      color: "#f7c86d",
      accent: "#33413b",
      groups: ["bug", "wing"],
    },
    shell: {
      label: "小贝壳",
      family: "shell",
      color: "#f5c6b8",
      accent: "#cf8f83",
      groups: ["treasure", "fan"],
    },
    pebble: {
      label: "小石头",
      family: "pebble",
      color: "#b8c7bf",
      accent: "#7d9289",
      groups: ["treasure", "round"],
    },
    star: {
      label: "星星",
      family: "star",
      color: "#f7c86d",
      accent: "#7b5b35",
      groups: ["treasure", "pointy"],
    },
    ball: {
      label: "小球",
      family: "ball",
      color: "#79bfd0",
      accent: "#f7c86d",
      groups: ["toy", "round"],
    },
    bone: {
      label: "骨头",
      family: "bone",
      color: "#fff4df",
      accent: "#8f6244",
      groups: ["toy", "long"],
    },
    "honey-pot": {
      label: "蜂蜜罐",
      family: "honey",
      color: "#f7c86d",
      accent: "#9a6a3a",
      groups: ["food", "pot"],
    },
    "paw-print": {
      label: "脚印",
      family: "paw",
      color: "#c98d5e",
      accent: "#6f543c",
      groups: ["track", "round"],
    },
  };

  const sortingGroups = {
    food: {
      label: "小点心",
      icon: "🍎",
      helper: "把能吃的小点心放进篮子。",
    },
    leaf: {
      label: "叶子",
      icon: "🍃",
      helper: "把叶子朋友放进篮子。",
    },
    seed: {
      label: "果果",
      icon: "🌰",
      helper: "把橡果、松果这样的果果放进篮子。",
    },
    flower: {
      label: "小花",
      icon: "🌸",
      helper: "把小花放进篮子。",
    },
    bug: {
      label: "会飞会爬",
      icon: "🦋",
      helper: "把小虫朋友放进篮子。",
    },
    treasure: {
      label: "小宝贝",
      icon: "⭐",
      helper: "把闪闪的小宝贝放进篮子。",
    },
    round: {
      label: "圆圆的",
      icon: "●",
      helper: "找圆圆的东西。",
    },
    long: {
      label: "长长的",
      icon: "┃",
      helper: "找长长的东西。",
    },
  };

  ForestAdventure.Data.ForestItems = {
    sortingGroups,
    visualItems,
  };
})(window);
