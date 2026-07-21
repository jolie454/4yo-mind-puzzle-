(function initHomeScene(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Constants, Dom } = ForestAdventure;

  function makeForestArt() {
    return Dom.el("div", { className: "home-forest-art", attrs: { "aria-hidden": "true" } }, [
      Dom.el("span", { className: "home-sun" }),
      Dom.el("span", { className: "home-cloud home-cloud--one" }),
      Dom.el("span", { className: "home-cloud home-cloud--two" }),
      Dom.el("span", { className: "home-tree home-tree--one" }),
      Dom.el("span", { className: "home-tree home-tree--two" }),
      Dom.el("span", { className: "home-tree home-tree--three" }),
      Dom.el("span", { className: "home-bush home-bush--one" }),
      Dom.el("span", { className: "home-bush home-bush--two" }),
      Dom.el("span", { className: "home-mushroom home-mushroom--one" }),
      Dom.el("span", { className: "home-mushroom home-mushroom--two" }),
      Dom.el("span", { className: "home-path" }),
    ]);
  }

  function makeSettingsPanel(ctx) {
    let panel;

    function refresh() {
      const settings = ctx.progress.getState().settings;
      panel.replaceChildren(
        Dom.el("div", { className: "home-settings__header" }, [
          Dom.el("h2", { className: "home-settings__title", text: "小耳朵" }),
          ForestAdventure.UI.button({
            iconName: "close",
            variant: "quiet",
            ariaLabel: "关闭设置",
            title: "关闭设置",
            soundCue: "setting",
            onClick() {
              panel.hidden = true;
            },
          }),
        ]),
        Dom.el("div", { className: "home-settings__grid" }, [
          ForestAdventure.UI.button({
            iconName: settings.sound ? "soundOn" : "soundOff",
            label: "声音",
            variant: settings.sound ? "leaf" : "quiet",
            ariaLabel: settings.sound ? "关闭声音" : "打开声音",
            soundCue: null,
            onClick() {
              ctx.audio.setSoundEnabled(!settings.sound);
              refresh();
            },
          }),
          ForestAdventure.UI.button({
            iconName: settings.voice ? "voiceOn" : "voiceOff",
            label: "语音",
            variant: settings.voice ? "leaf" : "quiet",
            ariaLabel: settings.voice ? "关闭语音" : "打开语音",
            soundCue: null,
            onClick() {
              const nextVoiceEnabled = !settings.voice;

              ctx.audio.setVoiceEnabled(nextVoiceEnabled);
              if (nextVoiceEnabled) {
                ctx.audio.speak("语音打开了。", { force: true });
              }

              refresh();
            },
          }),
          ForestAdventure.UI.button({
            iconName: settings.motion ? "motion" : "motionOff",
            label: "动画",
            variant: settings.motion ? "leaf" : "quiet",
            ariaLabel: settings.motion ? "关闭动画" : "打开动画",
            soundCue: "setting",
            onClick() {
              ctx.progress.updateSetting("motion", !settings.motion);
              ctx.animations.syncMotionPreference();
              refresh();
            },
          }),
        ]),
      );
    }

    panel = Dom.el("aside", {
      className: "home-settings",
      attrs: {
        "aria-label": "设置",
        hidden: true,
      },
    });
    refresh();

    return panel;
  }

  function getResumeTarget(ctx) {
    const target = ctx.progress.getResumeTarget();
    const knownScenes = Object.values(Constants.scenes);

    if (!target || !knownScenes.includes(target.name)) {
      return {
        name: Constants.scenes.map,
        params: {},
      };
    }

    return target;
  }

  function mount(ctx) {
    const settingsPanel = makeSettingsPanel(ctx);
    const resumeTarget = getResumeTarget(ctx);
    const adventureSummary = ForestAdventure.Data.Games.filter(
      (game) => game.status === "available",
    )
      .map((game) =>
        ctx.progress.getGameSummary(
          game.id,
          ctx.levels.getTargetLevelCount(game.id) || game.targetLevelCount,
        ),
      )
      .reduce(
        (summary, gameSummary) => ({
          completedLevels: summary.completedLevels + gameSummary.completedCount,
          totalLevels: summary.totalLevels + gameSummary.totalLevels,
          totalStars: summary.totalStars + gameSummary.totalStars,
        }),
        {
          completedLevels: 0,
          totalLevels: 0,
          totalStars: 0,
        },
      );
    const characterConfigs = [
      { id: "rabbit", action: "hop", mood: "happy", label: "兔子" },
      { id: "bear", action: "wave", mood: "curious", label: "小熊" },
      { id: "dog", action: "tail", mood: "happy", label: "小狗" },
      { id: "squirrel", action: "gather", mood: "curious", label: "松鼠" },
    ];

    const content = Dom.el("div", { className: "scene__content home-scene" }, [
      Dom.el("header", { className: "home-toolbar" }, [
        Dom.el("div", { className: "home-status" }, [
          Dom.el("span", { className: "home-status__mark", text: "🌲" }),
          Dom.el("span", {
            className: "home-status__text",
            text: `${adventureSummary.completedLevels}/${adventureSummary.totalLevels}`,
          }),
          Dom.el("span", {
            className: "home-status__stars",
            text: `★ ${adventureSummary.totalStars}`,
          }),
        ]),
        Dom.el("div", { className: "home-toolbar__actions" }, [
          ForestAdventure.UI.soundToggle(ctx),
          ForestAdventure.UI.voiceToggle(ctx),
          ForestAdventure.UI.button({
            iconName: "settings",
            variant: "quiet",
            ariaLabel: "打开设置",
            title: "打开设置",
            soundCue: "setting",
            onClick() {
              settingsPanel.hidden = false;
              ctx.animations.pop(settingsPanel);
            },
          }),
        ]),
      ]),
      Dom.el("section", { className: "home-stage" }, [
        Dom.el("div", { className: "home-brand" }, [
          Dom.el("p", { className: "home-kicker", text: "森林冒险" }),
          Dom.el("h1", { className: "home-title", text: Constants.appName }),
          Dom.el("p", {
            className: "home-subtitle",
            text: "小伙伴在等你",
          }),
        ]),
        Dom.el(
          "div",
          { className: "home-character-stage" },
          characterConfigs.map((characterConfig) =>
            ForestAdventure.Character.characterButton({
              ...characterConfig,
              onClick(event, character) {
                ctx.audio.play("character");
                ctx.audio.speak(character.readyLine);
                ctx.animations.pop(event.currentTarget);
                event.currentTarget.classList.add("is-reacting");
                event.currentTarget.addEventListener(
                  "animationend",
                  () => event.currentTarget.classList.remove("is-reacting"),
                  { once: true },
                );
              },
            }),
          ),
        ),
        Dom.el("div", { className: "home-actions" }, [
          ForestAdventure.UI.button({
            iconName: "play",
            label: "开始",
            size: "jumbo",
            variant: "primary",
            className: "home-start-button",
            ariaLabel: "开始冒险",
            soundCue: "start",
            onClick() {
              ctx.audio.speak("出发去森林地图。");
              ctx.go(resumeTarget.name, resumeTarget.params);
            },
          }),
          ForestAdventure.UI.button({
            iconName: "map",
            label: "地图",
            size: "large",
            variant: "leaf",
            ariaLabel: "打开森林地图",
            soundCue: "mapOpen",
            onClick() {
              ctx.go(Constants.scenes.map);
            },
          }),
        ]),
      ]),
      settingsPanel,
    ]);

    ctx.scene.replaceChildren(
      makeForestArt(),
      content,
    );
    ctx.audio.startAmbience("home");
    ctx.audio.speak("欢迎来到森林小冒险。");
  }

  ForestAdventure.Scenes = ForestAdventure.Scenes || {};
  ForestAdventure.Scenes.HomeScene = {
    mount,
  };
})(window);
