(function initEventBus(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});

  function createEventBus() {
    const listeners = new Map();

    function on(eventName, handler) {
      if (!listeners.has(eventName)) {
        listeners.set(eventName, new Set());
      }

      listeners.get(eventName).add(handler);

      return function unsubscribe() {
        off(eventName, handler);
      };
    }

    function off(eventName, handler) {
      const handlers = listeners.get(eventName);

      if (!handlers) {
        return;
      }

      handlers.delete(handler);

      if (handlers.size === 0) {
        listeners.delete(eventName);
      }
    }

    function emit(eventName, payload) {
      const handlers = listeners.get(eventName);

      if (!handlers) {
        return;
      }

      handlers.forEach((handler) => handler(payload));
    }

    return {
      emit,
      off,
      on,
    };
  }

  ForestAdventure.EventBus = {
    create: createEventBus,
  };
})(window);
