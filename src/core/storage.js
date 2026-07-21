(function initStorage(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});

  function getJSON(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn("Unable to read save data.", error);
      return fallback;
    }
  }

  function setJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn("Unable to write save data.", error);
      return false;
    }
  }

  function remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn("Unable to remove save data.", error);
      return false;
    }
  }

  ForestAdventure.Storage = {
    getJSON,
    remove,
    setJSON,
  };
})(window);
