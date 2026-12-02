import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type PropsWithChildren,
} from 'react';
import {
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
} from 'react-native';
import { createAudioPlayer } from 'expo-audio';

type SoundName = 'pop' | 'crash' | 'applause' | 'countdown';
type SoundPlayer = ReturnType<typeof createAudioPlayer>;
type SoundPlayers = Record<SoundName, SoundPlayer>;

interface SoundEffects {
  playPop: () => void;
  playCrash: () => void;
  playApplause: () => void;
  playCountdown: () => void;
}

const SoundEffectsContext = createContext<SoundEffects | null>(null);

export function PopSoundProvider({ children }: PropsWithChildren) {
  const playersRef = useRef<SoundPlayers | null>(null);

  useEffect(() => {
    const players = {
      pop: createAudioPlayer(require('../../../assets/audio/effect/pop.mp3')),
      crash: createAudioPlayer(require('../../../assets/audio/effect/crash.mp3')),
      applause: createAudioPlayer(require('../../../assets/audio/effect/applouse.mp3')),
      countdown: createAudioPlayer(require('../../../assets/audio/effect/countdown.mp3')),
    };
    players.pop.volume = 0.5;
    players.crash.volume = 0.9;
    players.applause.volume = 0.9;
    players.countdown.volume = 0.9;
    playersRef.current = players;

    return () => {
      playersRef.current = null;
      players.pop.release();
      players.crash.release();
      players.applause.release();
      players.countdown.release();
    };
  }, []);

  const playSound = useCallback((sound: SoundName) => {
    const player = playersRef.current?.[sound];
    if (!player) {
      console.error(`The ${sound} sound player is not initialized.`);
      return;
    }

    player.seekTo(0);
    player.play();
  }, []);

  const soundEffects = useMemo(
    () => ({
      playPop: () => playSound('pop'),
      playCrash: () => playSound('crash'),
      playApplause: () => playSound('applause'),
      playCountdown: () => playSound('countdown'),
    }),
    [playSound],
  );

  return (
    <SoundEffectsContext.Provider value={soundEffects}>
      {children}
    </SoundEffectsContext.Provider>
  );
}

export function useGameSoundEffects() {
  const soundEffects = useContext(SoundEffectsContext);
  if (!soundEffects) {
    throw new Error('Sound effects must be used inside PopSoundProvider.');
  }
  return soundEffects;
}

export function usePopSound() {
  return useGameSoundEffects().playPop;
}

export function PopPressable({ onPress, ...props }: PressableProps) {
  const playPop = usePopSound();
  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      playPop();
      onPress?.(event);
    },
    [onPress, playPop],
  );

  return <Pressable {...props} onPress={handlePress} />;
}
