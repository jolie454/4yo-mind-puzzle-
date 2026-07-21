(function initUI(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});
  const { Dom } = ForestAdventure;
  const iconPaths = {
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    motion:
      '<path d="M4 12h7"/><path d="m8 8 4 4-4 4"/><path d="M15 6c2 1 3 3 3 6s-1 5-3 6"/>',
    motionOff:
      '<path d="m4 4 16 16"/><path d="M4 12h5"/><path d="m8 8 4 4-1.5 1.5"/><path d="M15 6c2 1 3 3 3 6 0 1-.1 1.8-.4 2.6"/>',
    play: '<path d="M8 5v14l11-7-11-7Z"/>',
    reset:
      '<path d="M4 7v5h5"/><path d="M5.5 12a7 7 0 1 0 2-5L4 10"/>',
    settings:
      '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 2l.05.05a2 2 0 1 1-2.83 2.83l-.05-.05a1.8 1.8 0 0 0-2-.36 1.8 1.8 0 0 0-1.1 1.65V21a2 2 0 1 1-4 0v-.08a1.8 1.8 0 0 0-1.1-1.65 1.8 1.8 0 0 0-2 .36l-.05.05a2 2 0 1 1-2.83-2.83l.05-.05a1.8 1.8 0 0 0 .36-2 1.8 1.8 0 0 0-1.65-1.1H3a2 2 0 1 1 0-4h.08a1.8 1.8 0 0 0 1.65-1.1 1.8 1.8 0 0 0-.36-2l-.05-.05a2 2 0 1 1 2.83-2.83l.05.05a1.8 1.8 0 0 0 2 .36 1.8 1.8 0 0 0 1.1-1.65V3a2 2 0 1 1 4 0v.08a1.8 1.8 0 0 0 1.1 1.65 1.8 1.8 0 0 0 2-.36l.05-.05a2 2 0 1 1 2.83 2.83l-.05.05a1.8 1.8 0 0 0-.36 2 1.8 1.8 0 0 0 1.65 1.1H21a2 2 0 1 1 0 4h-.08a1.8 1.8 0 0 0-1.52 1.1Z"/>',
    soundOff:
      '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
    soundOn:
      '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 6a8 8 0 0 1 0 12"/>',
    sparkles:
      '<path d="M12 3 10.8 8.2 7 10l3.8 1.8L12 17l1.2-5.2L17 10l-3.8-1.8L12 3Z"/><path d="m5 15-.6 2.2L2.5 18l1.9.8L5 21l.6-2.2 1.9-.8-1.9-.8L5 15Z"/><path d="m19 3-.5 1.8L17 5.5l1.5.7L19 8l.5-1.8 1.5-.7-1.5-.7L19 3Z"/>',
    voiceOff:
      '<path d="m4 4 16 16"/><path d="M12 3a3 3 0 0 0-3 3v5c0 .8.3 1.5.8 2"/><path d="M15 9.5V6a3 3 0 0 0-4.8-2.4"/><path d="M19 10v1a7 7 0 0 1-1.7 4.6"/><path d="M5 10v1a7 7 0 0 0 7 7h1"/><path d="M12 18v3"/><path d="M8 21h8"/>',
    voiceOn:
      '<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 1 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v3"/><path d="M8 21h8"/>',
  };

  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ui-icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.innerHTML = iconPaths[name] || iconPaths.sparkles;

    return svg;
  }

  function button(options) {
    const config = {
      icon: "",
      iconName: "",
      iconNode: null,
      label: "",
      variant: "primary",
      size: "regular",
      ariaLabel: "",
      disabled: false,
      onClick: null,
      className: "",
      title: "",
      soundCue: "tap",
    };
    Object.assign(config, options || {});

    const iconNode =
      config.iconNode || (config.iconName ? icon(config.iconName) : null);
    const hasIcon = Boolean(iconNode || config.icon);
    const node = Dom.el(
      "button",
      {
        className: [
          "ui-button",
          `ui-button--${config.variant}`,
          config.size === "large" ? "ui-button--large" : "",
          config.size === "jumbo" ? "ui-button--jumbo" : "",
          !config.label ? "ui-button--icon" : "",
          config.className,
        ]
          .filter(Boolean)
          .join(" "),
        attrs: {
          type: "button",
          "aria-label": config.ariaLabel || config.label || config.title,
          disabled: config.disabled,
          title: config.title || config.ariaLabel || config.label,
        },
        on: {
          click(event) {
            if (config.soundCue !== null) {
              ForestAdventure.app?.audio.play(config.soundCue || "tap");
            }

            config.onClick?.(event);
          },
        },
      },
      [
        hasIcon
          ? Dom.el(
              "span",
              {
                className: "ui-button__icon",
                attrs: { "aria-hidden": "true" },
                text: iconNode ? undefined : config.icon,
              },
              iconNode || undefined,
            )
          : null,
        config.label
          ? Dom.el("span", {
              className: "ui-button__label",
              text: config.label,
            })
          : null,
      ],
    );

    return node;
  }

  function topBar({ title, onBack, actions }) {
    return Dom.el("header", { className: "top-bar" }, [
      onBack
        ? button({
            icon: "←",
            variant: "quiet",
            ariaLabel: "返回",
            title: "返回",
            onClick: onBack,
          })
        : Dom.el("span", { className: "status-chip", text: " " }),
      Dom.el("h1", { className: "top-bar__title", text: title }),
      Dom.el("div", { className: "top-bar__actions" }, actions || []),
    ]);
  }

  function soundToggle({ progress, audio }) {
    const enabled = progress.getState().settings.sound;

    return button({
      iconName: enabled ? "soundOn" : "soundOff",
      variant: "quiet",
      ariaLabel: enabled ? "关闭声音" : "打开声音",
      title: enabled ? "关闭声音" : "打开声音",
      soundCue: null,
      onClick() {
        audio.setSoundEnabled(!enabled);
        ForestAdventure.app.scenes.go(
          ForestAdventure.app.scenes.getActiveSceneName(),
          progress.getState().currentScene.params,
        );
      },
    });
  }

  function voiceToggle({ progress, audio }) {
    const enabled = progress.getState().settings.voice;

    return button({
      iconName: enabled ? "voiceOn" : "voiceOff",
      variant: "quiet",
      ariaLabel: enabled ? "关闭语音" : "打开语音",
      title: enabled ? "关闭语音" : "打开语音",
      soundCue: null,
      onClick() {
        const nextEnabled = !enabled;

        audio.setVoiceEnabled(nextEnabled);
        if (nextEnabled) {
          audio.speak("语音打开了。", { force: true });
        }

        ForestAdventure.app.scenes.go(
          ForestAdventure.app.scenes.getActiveSceneName(),
          progress.getState().currentScene.params,
        );
      },
    });
  }

  function motionToggle({ progress }) {
    const enabled = progress.getState().settings.motion;

    return button({
      iconName: enabled ? "motion" : "motionOff",
      variant: "quiet",
      ariaLabel: enabled ? "关闭动画" : "打开动画",
      title: enabled ? "关闭动画" : "打开动画",
      soundCue: "setting",
      onClick() {
        progress.updateSetting("motion", !enabled);
        ForestAdventure.app?.animations.syncMotionPreference();
        ForestAdventure.app.scenes.go(
          ForestAdventure.app.scenes.getActiveSceneName(),
          progress.getState().currentScene.params,
        );
      },
    });
  }

  ForestAdventure.UI = {
    button,
    icon,
    motionToggle,
    soundToggle,
    topBar,
    voiceToggle,
  };
})(window);
