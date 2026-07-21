(function initAnimationManager(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});

  function createAnimationManager({ progress }) {
    function prefersReducedMotion() {
      return Boolean(
        global.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
      );
    }

    function syncMotionPreference() {
      const motionEnabled = progress.getState().settings.motion;
      const shouldAnimate = motionEnabled && !prefersReducedMotion();

      document.documentElement.dataset.motion = shouldAnimate ? "on" : "off";

      return shouldAnimate;
    }

    function canAnimate() {
      return syncMotionPreference();
    }

    function restartClass(node, className) {
      if (!node || !canAnimate()) {
        return;
      }

      node.classList.remove(className);
      void node.offsetWidth;
      node.classList.add(className);
      node.addEventListener("animationend", function clearClass(event) {
        if (event.target !== node) {
          return;
        }

        node.classList.remove(className);
        node.removeEventListener("animationend", clearClass);
      });
    }

    function sceneEnter(node) {
      restartClass(node, "is-entering");
    }

    function wiggle(node) {
      restartClass(node, "is-wiggling");
    }

    function pop(node) {
      restartClass(node, "is-popping");
    }

    function glow(node) {
      restartClass(node, "is-glowing");
    }

    function encourage(node) {
      restartClass(node, "is-encouraged");
    }

    function answerFly(node) {
      restartClass(node, "is-answer-flying");
    }

    function celebrate(container) {
      if (!canAnimate()) {
        return;
      }

      const colors = [
        "var(--color-honey)",
        "var(--color-berry)",
        "var(--color-lilac)",
        "var(--color-water)",
        "var(--color-leaf)",
      ];

      for (let index = 0; index < 24; index += 1) {
        const petal = document.createElement("span");
        const angle = (Math.PI * 2 * index) / 24;
        const distance = 80 + Math.random() * 96;

        petal.className =
          index % 3 === 0 ? "celebration-star" : "celebration-petal";
        petal.style.setProperty("--petal-x", `${42 + Math.random() * 16}%`);
        petal.style.setProperty("--petal-y", `${38 + Math.random() * 12}%`);
        petal.style.setProperty("--petal-dx", `${Math.cos(angle) * distance}px`);
        petal.style.setProperty("--petal-dy", `${Math.sin(angle) * distance}px`);
        petal.style.setProperty("--petal-rotate", `${Math.random() * 180}deg`);
        petal.style.setProperty(
          "--petal-color",
          colors[index % colors.length],
        );
        container.appendChild(petal);
        petal.addEventListener("animationend", () => petal.remove(), {
          once: true,
        });
      }

      const ring = document.createElement("span");
      ring.className = "celebration-ring";
      container.appendChild(ring);
      ring.addEventListener("animationend", () => ring.remove(), {
        once: true,
      });
    }

    syncMotionPreference();

    return {
      answerFly,
      celebrate,
      encourage,
      glow,
      pop,
      sceneEnter,
      syncMotionPreference,
      wiggle,
    };
  }

  ForestAdventure.AnimationManager = {
    create: createAnimationManager,
  };
})(window);
