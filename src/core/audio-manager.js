(function initAudioManager(global) {
  const ForestAdventure = global.ForestAdventure || (global.ForestAdventure = {});

  const cueMap = {
    tap: {
      notes: [
        { frequency: 430, start: 0, duration: 0.035, gain: 0.028 },
        { frequency: 650, start: 0.035, duration: 0.045, gain: 0.022 },
      ],
    },
    setting: {
      notes: [{ frequency: 520, start: 0, duration: 0.08, gain: 0.026 }],
    },
    soundOn: {
      notes: [
        { frequency: 470, start: 0, duration: 0.07, gain: 0.03 },
        { frequency: 760, start: 0.07, duration: 0.11, gain: 0.028 },
      ],
    },
    soundOff: {
      notes: [
        { frequency: 460, start: 0, duration: 0.06, gain: 0.024 },
        { frequency: 320, start: 0.06, duration: 0.09, gain: 0.018 },
      ],
    },
    voiceOn: {
      notes: [
        { frequency: 600, start: 0, duration: 0.06, gain: 0.026 },
        { frequency: 820, start: 0.065, duration: 0.1, gain: 0.024 },
      ],
    },
    voiceOff: {
      notes: [{ frequency: 310, start: 0, duration: 0.12, gain: 0.018 }],
    },
    page: {
      noise: [{ start: 0, duration: 0.14, gain: 0.018, filter: 1100 }],
      notes: [{ frequency: 380, start: 0.03, duration: 0.1, gain: 0.018 }],
    },
    start: {
      notes: [
        { frequency: 520, start: 0, duration: 0.08, gain: 0.032 },
        { frequency: 700, start: 0.08, duration: 0.1, gain: 0.03 },
        { frequency: 930, start: 0.19, duration: 0.14, gain: 0.026 },
      ],
    },
    mapOpen: {
      notes: [
        { frequency: 392, start: 0, duration: 0.08, gain: 0.024 },
        { frequency: 523, start: 0.08, duration: 0.12, gain: 0.026 },
      ],
    },
    character: {
      notes: [
        { frequency: 620, start: 0, duration: 0.05, gain: 0.024 },
        { frequency: 740, start: 0.06, duration: 0.07, gain: 0.02 },
      ],
    },
    choice: {
      notes: [{ frequency: 510, start: 0, duration: 0.075, gain: 0.022 }],
    },
    level: {
      notes: [
        { frequency: 440, start: 0, duration: 0.06, gain: 0.02 },
        { frequency: 554, start: 0.055, duration: 0.08, gain: 0.018 },
      ],
    },
    success: {
      notes: [
        { frequency: 523, start: 0, duration: 0.08, gain: 0.036 },
        { frequency: 659, start: 0.08, duration: 0.1, gain: 0.034 },
        { frequency: 784, start: 0.18, duration: 0.14, gain: 0.03 },
        { frequency: 1046, start: 0.29, duration: 0.16, gain: 0.025 },
      ],
    },
    retry: {
      notes: [
        { frequency: 290, start: 0, duration: 0.09, gain: 0.022 },
        { frequency: 360, start: 0.1, duration: 0.11, gain: 0.02 },
      ],
      noise: [{ start: 0, duration: 0.12, gain: 0.01, filter: 700 }],
    },
    locked: {
      notes: [
        { frequency: 260, start: 0, duration: 0.08, gain: 0.02 },
        { frequency: 240, start: 0.09, duration: 0.09, gain: 0.015 },
      ],
    },
    unlock: {
      notes: [
        { frequency: 500, start: 0, duration: 0.06, gain: 0.026 },
        { frequency: 760, start: 0.07, duration: 0.12, gain: 0.032 },
        { frequency: 980, start: 0.19, duration: 0.16, gain: 0.026 },
      ],
    },
    complete: {
      notes: [
        { frequency: 392, start: 0, duration: 0.09, gain: 0.032 },
        { frequency: 523, start: 0.1, duration: 0.11, gain: 0.034 },
        { frequency: 659, start: 0.21, duration: 0.13, gain: 0.034 },
        { frequency: 784, start: 0.34, duration: 0.2, gain: 0.03 },
      ],
      noise: [{ start: 0.08, duration: 0.26, gain: 0.014, filter: 1800 }],
    },
    sparkle: {
      notes: [
        { frequency: 880, start: 0, duration: 0.05, gain: 0.018 },
        { frequency: 1175, start: 0.07, duration: 0.07, gain: 0.016 },
      ],
    },
  };

  const ambienceProfiles = {
    home: {
      windGain: 0.006,
      windFilter: 520,
      accents: ["birdHigh", "leafBell"],
      minDelay: 2400,
      maxDelay: 5200,
    },
    map: {
      windGain: 0.005,
      windFilter: 440,
      accents: ["birdLow", "pathBell"],
      minDelay: 2800,
      maxDelay: 6000,
    },
    game: {
      windGain: 0.004,
      windFilter: 620,
      accents: ["leafBell"],
      minDelay: 4200,
      maxDelay: 7600,
    },
  };

  const ambientAccentMap = {
    birdHigh: {
      notes: [
        { frequency: 1200, start: 0, duration: 0.055, gain: 0.012 },
        { frequency: 1450, start: 0.07, duration: 0.07, gain: 0.011 },
      ],
    },
    birdLow: {
      notes: [
        { frequency: 760, start: 0, duration: 0.07, gain: 0.011 },
        { frequency: 980, start: 0.08, duration: 0.08, gain: 0.01 },
      ],
    },
    leafBell: {
      notes: [
        { frequency: 640, start: 0, duration: 0.12, gain: 0.01 },
        { frequency: 960, start: 0.11, duration: 0.14, gain: 0.008 },
      ],
    },
    pathBell: {
      notes: [
        { frequency: 560, start: 0, duration: 0.1, gain: 0.01 },
        { frequency: 720, start: 0.09, duration: 0.12, gain: 0.009 },
      ],
    },
  };

  function createAudioManager({ progress }) {
    let audioContext;
    let masterGain;
    let effectsGain;
    let ambienceGain;
    let ambienceScene = "";
    let ambienceSource = null;
    let ambienceFilter = null;
    const ambienceTimers = new Set();
    let lastSpeech = {
      message: "",
      at: 0,
    };

    function isSoundEnabled() {
      return progress.getState().settings.sound;
    }

    function isVoiceEnabled() {
      return progress.getState().settings.voice;
    }

    function getContext({ allowMuted } = {}) {
      if (!allowMuted && !isSoundEnabled()) {
        return null;
      }

      if (!audioContext) {
        const AudioContextClass =
          global.AudioContext || global.webkitAudioContext;
        audioContext = AudioContextClass ? new AudioContextClass() : null;

        if (audioContext) {
          masterGain = audioContext.createGain();
          effectsGain = audioContext.createGain();
          ambienceGain = audioContext.createGain();
          masterGain.gain.value = 0.82;
          effectsGain.gain.value = 0.9;
          ambienceGain.gain.value = 0.55;
          effectsGain.connect(masterGain);
          ambienceGain.connect(masterGain);
          masterGain.connect(audioContext.destination);
        }
      }

      return audioContext;
    }

    function unlock() {
      const context = getContext({ allowMuted: true });

      if (context?.state === "suspended") {
        context.resume();
      }

      if (isSoundEnabled() && ambienceScene && !ambienceSource) {
        startAmbience(ambienceScene);
      }
    }

    function createNoiseBuffer(context) {
      const duration = 1;
      const sampleCount = context.sampleRate * duration;
      const buffer = context.createBuffer(1, sampleCount, context.sampleRate);
      const data = buffer.getChannelData(0);

      for (let index = 0; index < sampleCount; index += 1) {
        data[index] = Math.random() * 2 - 1;
      }

      return buffer;
    }

    function playNote(context, note, outputNode) {
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();
      const startAt = context.currentTime + note.start;
      const endAt = startAt + note.duration;

      oscillator.type = note.type || "sine";
      oscillator.frequency.setValueAtTime(note.frequency, startAt);

      if (note.endFrequency) {
        oscillator.frequency.exponentialRampToValueAtTime(
          note.endFrequency,
          endAt,
        );
      }

      gainNode.gain.setValueAtTime(0.0001, startAt);
      gainNode.gain.exponentialRampToValueAtTime(note.gain, startAt + 0.012);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, endAt);

      oscillator.connect(gainNode);
      gainNode.connect(outputNode);
      oscillator.start(startAt);
      oscillator.stop(endAt + 0.02);
    }

    function playNoise(context, noise, outputNode) {
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gainNode = context.createGain();
      const startAt = context.currentTime + noise.start;
      const endAt = startAt + noise.duration;

      source.buffer = createNoiseBuffer(context);
      filter.type = noise.filterType || "bandpass";
      filter.frequency.setValueAtTime(noise.filter || 900, startAt);
      filter.Q.value = noise.q || 0.8;
      gainNode.gain.setValueAtTime(0.0001, startAt);
      gainNode.gain.exponentialRampToValueAtTime(noise.gain, startAt + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, endAt);

      source.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(outputNode);
      source.start(startAt);
      source.stop(endAt + 0.02);
    }

    function playCueDefinition(definition, outputNode) {
      const context = getContext();

      if (!context || !definition) {
        return;
      }

      unlock();
      const destination = outputNode || effectsGain || masterGain;

      if (!destination) {
        return;
      }

      definition.notes?.forEach((note) =>
        playNote(context, note, destination),
      );
      definition.noise?.forEach((noise) =>
        playNoise(context, noise, destination),
      );
    }

    function play(cueName) {
      playCueDefinition(cueMap[cueName]);
    }

    function clearAmbienceTimers() {
      ambienceTimers.forEach((timer) => global.clearTimeout(timer));
      ambienceTimers.clear();
    }

    function stopWind() {
      if (ambienceSource) {
        try {
          ambienceSource.stop();
        } catch (error) {
          // Source may already have stopped.
        }
      }

      ambienceSource = null;
      ambienceFilter = null;
    }

    function stopAmbience() {
      clearAmbienceTimers();
      stopWind();
    }

    function scheduleAmbienceAccent(sceneName) {
      const profile = ambienceProfiles[sceneName];

      if (!profile || !isSoundEnabled()) {
        return;
      }

      const delay =
        profile.minDelay +
        Math.random() * Math.max(0, profile.maxDelay - profile.minDelay);
      const timer = global.setTimeout(() => {
        ambienceTimers.delete(timer);

        if (ambienceScene !== sceneName || !isSoundEnabled()) {
          return;
        }

        const accentName =
          profile.accents[Math.floor(Math.random() * profile.accents.length)];
        playCueDefinition(ambientAccentMap[accentName], ambienceGain);
        scheduleAmbienceAccent(sceneName);
      }, delay);

      ambienceTimers.add(timer);
    }

    function startWind(sceneName) {
      const context = getContext();
      const profile = ambienceProfiles[sceneName];

      if (!context || !profile || ambienceSource) {
        return;
      }

      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gainNode = context.createGain();

      source.buffer = createNoiseBuffer(context);
      source.loop = true;
      filter.type = "lowpass";
      filter.frequency.value = profile.windFilter;
      filter.Q.value = 0.35;
      gainNode.gain.value = profile.windGain;

      source.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ambienceGain);
      source.start();

      ambienceSource = source;
      ambienceFilter = filter;
    }

    function startAmbience(sceneName) {
      ambienceScene = sceneName;
      clearAmbienceTimers();
      stopWind();

      if (!isSoundEnabled()) {
        return;
      }

      startWind(sceneName);
      scheduleAmbienceAccent(sceneName);
    }

    function chooseVoice() {
      if (!("speechSynthesis" in global)) {
        return null;
      }

      const voices = global.speechSynthesis.getVoices();
      return (
        voices.find((voice) => voice.lang === "zh-CN") ||
        voices.find((voice) => voice.lang?.startsWith("zh")) ||
        null
      );
    }

    function speak(message, options) {
      const text = String(message || "").trim();
      const now = Date.now();

      if (
        !text ||
        !isVoiceEnabled() ||
        !("speechSynthesis" in global) ||
        (!options?.force &&
          lastSpeech.message === text &&
          now - lastSpeech.at < 900)
      ) {
        return;
      }

      global.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const voice = chooseVoice();

      utterance.lang = voice?.lang || "zh-CN";
      utterance.voice = voice;
      utterance.rate = options?.rate || 0.88;
      utterance.pitch = options?.pitch || 1.18;
      utterance.volume = options?.volume || 1;

      lastSpeech = {
        message: text,
        at: now,
      };
      global.speechSynthesis.speak(utterance);
    }

    function cancelSpeech() {
      if ("speechSynthesis" in global) {
        global.speechSynthesis.cancel();
      }
    }

    function setSoundEnabled(value) {
      const enabled = Boolean(value);
      const wasEnabled = isSoundEnabled();

      if (enabled === wasEnabled) {
        return;
      }

      if (!enabled) {
        playCueDefinition(cueMap.soundOff, effectsGain);
        progress.updateSetting("sound", false);
        stopAmbience();
        return;
      }

      progress.updateSetting("sound", true);
      play("soundOn");

      if (ambienceScene) {
        startAmbience(ambienceScene);
      }
    }

    function setVoiceEnabled(value) {
      const enabled = Boolean(value);
      const wasEnabled = isVoiceEnabled();

      if (enabled === wasEnabled) {
        return;
      }

      progress.updateSetting("voice", enabled);

      if (!enabled) {
        cancelSpeech();
        play("voiceOff");
        return;
      }

      play("voiceOn");
    }

    function getAudioState() {
      return {
        ambienceScene,
        hasAudioContext: Boolean(audioContext),
        sound: isSoundEnabled(),
        voice: isVoiceEnabled(),
      };
    }

    return {
      cancelSpeech,
      getAudioState,
      play,
      setSoundEnabled,
      setVoiceEnabled,
      speak,
      startAmbience,
      stopAmbience,
      unlock,
    };
  }

  ForestAdventure.AudioManager = {
    create: createAudioManager,
  };
})(window);
