// Video Template - Bayna App Demo
import { useEffect, useRef } from 'react';
import { useVideoPlayer } from '@/lib/video';
import { AnimatePresence } from 'framer-motion';

import { PersistentBackground } from './scenes/PersistentBackground';
import { AppFrame } from './scenes/AppFrame';
import { LoginScene } from './scenes/LoginScene';
import { ChatScene } from './scenes/ChatScene';

export const SCENE_DURATIONS: Record<string, number> = {
  scene0_login:    6000,
  scene1_greeting: 6000,
  scene2_typing:   6000,
  scene3_result:   12000,
};

const SCENE_START_SEC: Record<string, number> = (() => {
  const out: Record<string, number> = {};
  let cumulativeMs = 0;
  for (const [key, ms] of Object.entries(SCENE_DURATIONS)) {
    out[key] = cumulativeMs / 1000;
    cumulativeMs += ms;
  }
  return out;
})();

const AUDIO_SEEK_EPSILON_SEC = 0.18;

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  muted = false,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  muted?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop });

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '');
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    const targetTime = SCENE_START_SEC[baseSceneKey] ?? 0;
    if (Math.abs(audio.currentTime - targetTime) > AUDIO_SEEK_EPSILON_SEC) {
      audio.currentTime = targetTime;
    }
    audio.play().catch(() => {});
  }, [currentSceneKey, baseSceneKey, muted]);

  return (
    <>
      <div
        className="w-full h-screen overflow-hidden relative font-body"
        style={{ backgroundColor: 'var(--color-bg-muted)' }}
      >
        <PersistentBackground currentScene={sceneIndex} />

        <AppFrame currentScene={sceneIndex}>
          <AnimatePresence mode="popLayout">
            {currentScene === 0 && <LoginScene key="login" />}
            {currentScene >= 1 && currentScene <= 3 && (
              <ChatScene
                key={currentSceneKey}
                step={
                  sceneIndex === 1
                    ? 'greeting'
                    : sceneIndex === 2
                    ? 'typing'
                    : 'result'
                }
              />
            )}
          </AnimatePresence>
        </AppFrame>
      </div>

      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/bg_music.mp3`}
        preload="auto"
        autoPlay
        muted={muted}
      />
    </>
  );
}
