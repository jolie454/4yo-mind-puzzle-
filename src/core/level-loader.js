(function initLevelLoader(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});

  function getGameConfig(gameId) {
    return ForestAdventure.Data.Games.find((game) => game.id === gameId);
  }

  function getLevelPack(gameId) {
    return ForestAdventure.Data.LevelPacks[gameId] || null;
  }

  function getLevels(gameId) {
    return getLevelPack(gameId)?.levels || [];
  }

  function getLevel(gameId, levelNumber) {
    return getLevels(gameId).find((level) => level.level === Number(levelNumber));
  }

  function getLevelSummaries(gameId) {
    return getLevels(gameId).map((level) => ({
      difficulty: level.difficulty,
      level: level.level,
      pattern: level.pattern || "",
    }));
  }

  function getTargetLevelCount(gameId) {
    return getLevelPack(gameId)?.targetLevelCount || 0;
  }

  function getDifficultyBands(gameId) {
    return getLevelPack(gameId)?.difficultyBands || [];
  }

  function validateLevelPack(gameId) {
    const pack = getLevelPack(gameId);
    const errors = [];

    if (!pack) {
      return {
        errors: [`Missing level pack: ${gameId}`],
        valid: false,
      };
    }

    const levels = getLevels(gameId);
    const itemIds = new Set(Object.keys(pack.visualItems || {}));
    const levelNumbers = new Set();

    function checkItemId(levelNumber, itemId, context) {
      if (itemId && !itemIds.has(itemId)) {
        errors.push(`Level ${levelNumber} uses unknown ${context}: ${itemId}.`);
      }
    }

    if (levels.length !== pack.targetLevelCount) {
      errors.push(
        `Expected ${pack.targetLevelCount} levels, found ${levels.length}.`,
      );
    }

    levels.forEach((level, index) => {
      const expectedLevel = index + 1;

      if (level.level !== expectedLevel) {
        errors.push(`Level ${expectedLevel} is stored as ${level.level}.`);
      }

      if (levelNumbers.has(level.level)) {
        errors.push(`Duplicate level number: ${level.level}.`);
      }

      levelNumbers.add(level.level);

      [...(level.sequence || []), ...(level.answerChoices || []), level.answer]
        .filter(Boolean)
        .forEach((itemId) => {
          checkItemId(level.level, itemId, "item");
        });

      if (!level.answerChoices?.includes(level.answer)) {
        errors.push(`Level ${level.level} answer is not in choices.`);
      }

      [
        "targetItems",
        "distractorItems",
        "itemChoices",
        "items",
        "cells",
        "leftItems",
        "rightItems",
      ].forEach((fieldName) => {
        if (Array.isArray(level[fieldName])) {
          level[fieldName].forEach((itemId) => {
            checkItemId(level.level, itemId, fieldName);
          });
        }
      });

      if (Array.isArray(level.targetItems) && Array.isArray(level.itemChoices)) {
        level.targetItems.forEach((itemId) => {
          if (!level.itemChoices.includes(itemId)) {
            errors.push(`Level ${level.level} target item is not clickable: ${itemId}.`);
          }
        });
      }

      if (Array.isArray(level.cells) && level.missingIndex !== undefined) {
        const missingItem = level.cells[level.missingIndex];

        if (!missingItem) {
          errors.push(`Level ${level.level} puzzle missing index is invalid.`);
        }

        if (missingItem && missingItem !== level.answer) {
          errors.push(`Level ${level.level} puzzle answer does not match missing cell.`);
        }
      }

      if (Array.isArray(level.leftItems) && Array.isArray(level.rightItems)) {
        if (level.leftItems.length !== level.rightItems.length) {
          errors.push(`Level ${level.level} scenes have different lengths.`);
        }

        if (level.rightItems[level.answerIndex] !== level.answer) {
          errors.push(`Level ${level.level} difference answer index does not match answer.`);
        }
      }

      if (Array.isArray(level.houses)) {
        const houseIds = new Set(level.houses.map((house) => house.id));
        const targetHouse = level.houses.find(
          (house) => house.id === level.targetHouseId,
        );

        if (!targetHouse) {
          errors.push(`Level ${level.level} target house is missing.`);
        }

        if (houseIds.size !== level.houses.length) {
          errors.push(`Level ${level.level} has duplicate house ids.`);
        }

        if (targetHouse?.resident && targetHouse.resident !== level.answer) {
          errors.push(`Level ${level.level} target resident does not match answer.`);
        }

        level.houses.forEach((house) => {
          checkItemId(level.level, house.resident, "resident");
          (house.clueIds || []).forEach((clueId) => {
            checkItemId(level.level, clueId, "house clue");
          });
        });
      }
    });

    return {
      errors,
      valid: errors.length === 0,
    };
  }

  ForestAdventure.LevelLoader = {
    getDifficultyBands,
    getGameConfig,
    getLevel,
    getLevelPack,
    getLevels,
    getLevelSummaries,
    getTargetLevelCount,
    validateLevelPack,
  };
})(window);
