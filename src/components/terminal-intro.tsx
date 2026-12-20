"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./terminal-intro.module.css";

type Tone = "prompt" | "command" | "plain" | "keyword" | "info" | "success" | "warning";

type Segment = {
  text: string;
  tone: Tone;
};

type TerminalLine = {
  segments: Segment[];
  pauseAfter?: number;
};

const sessionKey = "yash-portfolio-terminal-intro";
// CC0 sample by StavSounds: https://freesound.org/people/StavSounds/sounds/766640/
const keySoundUrl = "/sounds/keyboard-tactile-9.mp3";
const keySoundOffset = 0.01;
const typingSoundVolume = 0.7;
let introCompletedInThisDocument = false;

function markIntroCompleted() {
  introCompletedInThisDocument = true;
  try {
    window.sessionStorage.setItem(sessionKey, "complete");
  } catch (error) {
    console.warn("Could not save the terminal intro session.", error);
  }
}

const terminalLines: TerminalLine[] = [
  {
    segments: [
      { text: "C:\\Users\\Yash\\yash-portfolio> ", tone: "prompt" },
      { text: "npm run start", tone: "command" },
    ],
    pauseAfter: 180,
  },
  { segments: [{ text: "Initializing Yash's digital workspace...", tone: "plain" }], pauseAfter: 110 },
  {
    segments: [
      { text: "import", tone: "keyword" },
      { text: " Developer ", tone: "plain" },
      { text: "from", tone: "keyword" },
      { text: " './Yash';", tone: "info" },
    ],
    pauseAfter: 140,
  },
  {
    segments: [
      { text: "[OK] ", tone: "success" },
      { text: "Developer profile initialized", tone: "plain" },
    ],
    pauseAfter: 110,
  },
  {
    segments: [
      { text: "const", tone: "keyword" },
      { text: " projects = ", tone: "plain" },
      { text: "await", tone: "keyword" },
      { text: " loadProjects", tone: "info" },
      { text: "();", tone: "plain" },
    ],
    pauseAfter: 140,
  },
  {
    segments: [
      { text: "[OK] ", tone: "success" },
      { text: "Projects database connected", tone: "plain" },
    ],
    pauseAfter: 110,
  },
  {
    segments: [
      { text: "initializeCreativeEngine", tone: "info" },
      { text: "();", tone: "plain" },
    ],
    pauseAfter: 140,
  },
  {
    segments: [
      { text: "[OK] ", tone: "success" },
      { text: "Creative engine ready", tone: "plain" },
    ],
    pauseAfter: 110,
  },
  {
    segments: [
      { text: "load3DEnvironment", tone: "info" },
      { text: "();", tone: "plain" },
    ],
    pauseAfter: 140,
  },
  {
    segments: [
      { text: "[OK] ", tone: "success" },
      { text: "3D environment initialized", tone: "plain" },
    ],
    pauseAfter: 110,
  },
  {
    segments: [
      { text: "[!] ", tone: "warning" },
      { text: "Establishing visual connection...", tone: "plain" },
    ],
    pauseAfter: 180,
  },
  {
    segments: [
      { text: "[SUCCESS] ", tone: "success" },
      { text: "All systems operational", tone: "plain" },
    ],
    pauseAfter: 180,
  },
  { segments: [{ text: "WELCOME, VISITOR.", tone: "plain" }], pauseAfter: 110 },
  { segments: [{ text: "I'M YASH MAKWANA.", tone: "plain" }], pauseAfter: 110 },
  {
    segments: [{ text: "CREATIVE TECHNOLOGY · DEVELOPMENT · 3D", tone: "info" }],
    pauseAfter: 900,
  },
];

function lineLength(line: TerminalLine) {
  return line.segments.reduce((length, segment) => length + segment.text.length, 0);
}

export function TerminalIntro() {
  const [currentLine, setCurrentLine] = useState(-1);
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const cancelled = useRef(false);
  const activeTimer = useRef<number | null>(null);
  const exitTimer = useRef<number | null>(null);
  const previousOverflow = useRef<string | null>(null);
  const audioContext = useRef<AudioContext | null>(null);
  const keySoundBuffer = useRef<AudioBuffer | null>(null);
  const activeKeySound = useRef<{
    source: AudioBufferSourceNode;
    gain: GainNode;
    endsAt: number;
  } | null>(null);
  const audioRequest = useRef<AbortController | null>(null);
  const stopAudioRef = useRef<() => void>(() => {});

  useEffect(() => {
    cancelled.current = false;
    let audioGestureListenersAttached = false;
    let soundBytesPromise: Promise<ArrayBuffer | null> | null = null;
    let soundDecodePromise: Promise<AudioBuffer | null> | null = null;

    const removeAudioGestureListeners = () => {
      if (!audioGestureListenersAttached) return;
      document.removeEventListener("pointerdown", enableTypingAudio, true);
      document.removeEventListener("keydown", enableTypingAudio, true);
      audioGestureListenersAttached = false;
    };

    const stopTypingAudio = () => {
      removeAudioGestureListeners();
      audioRequest.current?.abort();
      audioRequest.current = null;

      const activeSound = activeKeySound.current;
      activeKeySound.current = null;
      if (activeSound) {
        activeSound.source.onended = null;
        activeSound.source.stop();
        activeSound.source.disconnect();
        activeSound.gain.disconnect();
      }

      keySoundBuffer.current = null;
      const context = audioContext.current;
      audioContext.current = null;
      if (context && context.state !== "closed") {
        void context.close().catch((error: unknown) => {
          console.warn("Could not close the terminal audio context.", error);
        });
      }
    };

    const loadSoundBuffer = (context: AudioContext) => {
      if (keySoundBuffer.current) return Promise.resolve(keySoundBuffer.current);
      if (!soundBytesPromise) return Promise.resolve(null);
      if (soundDecodePromise) return soundDecodePromise;

      soundDecodePromise = soundBytesPromise
        .then((encodedSound) => {
          if (!encodedSound || cancelled.current) return null;
          return context.decodeAudioData(encodedSound.slice(0));
        })
        .then((buffer) => {
          if (!buffer || cancelled.current) return null;

          let peak = 0;
          for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
            const samples = buffer.getChannelData(channel);
            for (let sample = 0; sample < samples.length; sample += 1) {
              peak = Math.max(peak, Math.abs(samples[sample]));
            }
          }

          if (peak > 0) {
            const normalization = Math.min(0.4 / peak, 4);
            for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
              const samples = buffer.getChannelData(channel);
              for (let sample = 0; sample < samples.length; sample += 1) {
                samples[sample] *= normalization;
              }
            }
          }

          keySoundBuffer.current = buffer;
          return buffer;
        })
        .catch((error: unknown) => {
          if (!cancelled.current) console.warn("Could not decode terminal typing sounds.", error);
          return null;
        })
        .finally(() => {
          soundDecodePromise = null;
        });

      return soundDecodePromise;
    };

    const attemptAudioStart = () => {
      if (cancelled.current) return;
      if (!window.AudioContext) {
        console.warn("Web Audio is unavailable; terminal typing sounds are disabled.");
        return;
      }

      let context = audioContext.current;
      if (!context) {
        try {
          context = new window.AudioContext();
          audioContext.current = context;
        } catch (error) {
          console.warn("Could not create the terminal audio context.", error);
          return;
        }
      }

      void context
        .resume()
        .then(async () => {
          const buffer = await loadSoundBuffer(context);
          if (!cancelled.current && context.state === "running" && buffer) {
            removeAudioGestureListeners();
          }
        })
        .catch((error: unknown) => {
          if (cancelled.current) return;
          if (error instanceof DOMException && error.name === "NotAllowedError") return;
          console.warn("Could not resume terminal typing audio.", error);
        });
    };

    const enableTypingAudio = (event: Event) => {
      if (cancelled.current || event.isTrusted === false) return;
      if (event.target instanceof Element && event.target.closest(`.${styles.skipButton}`)) return;
      attemptAudioStart();
    };

    stopAudioRef.current = stopTypingAudio;

    const playTypingSound = () => {
      const context = audioContext.current;
      const buffer = keySoundBuffer.current;
      if (!context || context.state !== "running" || !buffer) return;

      const previousSound = activeKeySound.current;
      if (previousSound) {
        if (context.currentTime < previousSound.endsAt) return;
        activeKeySound.current = null;
        previousSound.source.disconnect();
        previousSound.gain.disconnect();
      }

      const source = context.createBufferSource();
      const gain = context.createGain();
      const now = context.currentTime;
      const duration = Math.min(buffer.duration - keySoundOffset, 0.008);
      source.buffer = buffer;
      source.playbackRate.value = 0.96 + Math.random() * 0.08;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(
        typingSoundVolume * (0.98 + Math.random() * 0.04),
        now + 0.001,
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      source.connect(gain);
      gain.connect(context.destination);
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
        if (activeKeySound.current?.source === source) activeKeySound.current = null;
      };
      activeKeySound.current = { source, gain, endsAt: now + duration };
      source.start(now, keySoundOffset, duration);
    };

    const hideIntro = () => {
      if (cancelled.current) return;
      stopTypingAudio();
      setIsExiting(true);
      cancelled.current = true;
      exitTimer.current = window.setTimeout(() => {
        setIsHidden(true);
        if (previousOverflow.current !== null) {
          document.body.style.overflow = previousOverflow.current;
          previousOverflow.current = null;
        }
      }, 450);
    };

    const wait = (duration: number) =>
      new Promise<void>((resolve) => {
        activeTimer.current = window.setTimeout(resolve, duration);
      });

    const start = async () => {
      let alreadyCompleted = introCompletedInThisDocument;
      try {
        alreadyCompleted = window.sessionStorage.getItem(sessionKey) === "complete";
      } catch (error) {
        console.warn("Could not access session storage for the terminal intro.", error);
      }

      if (alreadyCompleted) {
        setIsHidden(true);
        return;
      }
      document.documentElement.removeAttribute("data-terminal-intro-seen");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        markIntroCompleted();
        setIsHidden(true);
        return;
      }

      document.addEventListener("pointerdown", enableTypingAudio, true);
      document.addEventListener("keydown", enableTypingAudio, true);
      audioGestureListenersAttached = true;

      const controller = new AbortController();
      audioRequest.current = controller;
      soundBytesPromise = fetch(keySoundUrl, { signal: controller.signal })
        .then((response) => {
          if (!response.ok) throw new Error(`Keyboard sound request failed: ${response.status}`);
          return response.arrayBuffer();
        })
        .catch((error: unknown) => {
          if (!controller.signal.aborted && !cancelled.current) {
            console.warn("Could not preload terminal typing sounds.", error);
          }
          return null;
        })
        .finally(() => {
          if (audioRequest.current === controller) audioRequest.current = null;
        });
      attemptAudioStart();

      previousOverflow.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      for (let lineIndex = 0; lineIndex < terminalLines.length; lineIndex += 1) {
        if (cancelled.current) return;
        const line = terminalLines[lineIndex];
        const length = lineLength(line);
        const fullText = line.segments.map((segment) => segment.text).join("");
        setCurrentLine(lineIndex);
        setVisibleCharacters(0);

        for (let character = 1; character <= length; character += 1) {
          if (cancelled.current) return;
          setVisibleCharacters(character);
          playTypingSound();
          const currentCharacter = fullText.charAt(character - 1);
          const punctuationPause = /[.,;:!?]/.test(currentCharacter) ? 22 : 0;
          await wait(8 + Math.random() * 8 + punctuationPause);
        }

        await wait(line.pauseAfter ?? 320);
      }

      if (!cancelled.current) {
        markIntroCompleted();
        hideIntro();
      }
    };

    void start();

    return () => {
      cancelled.current = true;
      if (activeTimer.current !== null) window.clearTimeout(activeTimer.current);
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
      stopTypingAudio();
      stopAudioRef.current = () => {};
      if (previousOverflow.current !== null) {
        document.body.style.overflow = previousOverflow.current;
        previousOverflow.current = null;
      }
    };
  }, []);

  const skipIntro = () => {
    if (isExiting) return;
    markIntroCompleted();
    cancelled.current = true;
    stopAudioRef.current();
    if (activeTimer.current !== null) window.clearTimeout(activeTimer.current);
    setIsExiting(true);
    exitTimer.current = window.setTimeout(() => {
      setIsHidden(true);
      if (previousOverflow.current !== null) {
        document.body.style.overflow = previousOverflow.current;
        previousOverflow.current = null;
      }
    }, 450);
  };

  if (isHidden) return null;

  return (
    <div
      className={`${styles.backdrop}${isExiting ? ` ${styles.exiting}` : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Command Prompt loading screen"
    >
      <div className={styles.terminalBody} aria-live="off">
        <div className={styles.lines}>
          {terminalLines.map((line, lineIndex) => {
            if (lineIndex > currentLine) return null;

            let remainingCharacters =
              lineIndex < currentLine ? lineLength(line) : visibleCharacters;

            return (
              <div className={styles.line} key={lineIndex}>
                {line.segments.map((segment, segmentIndex) => {
                  const shownCharacters = Math.min(remainingCharacters, segment.text.length);
                  remainingCharacters -= shownCharacters;
                  return (
                    <span className={styles[segment.tone]} key={segmentIndex}>
                      {segment.text.slice(0, shownCharacters)}
                    </span>
                  );
                })}
                {lineIndex === currentLine && <span className={styles.cursor} aria-hidden="true" />}
              </div>
            );
          })}
        </div>
        <button className={styles.skipButton} onClick={skipIntro} type="button">
          Skip intro
        </button>
      </div>
    </div>
  );
}
