import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { createAudioPlayer } from 'expo-audio';
import type { AudioSource } from 'expo-audio';

import { HomeScreen as GameHomeScreen } from '@/components/home/HomeScreen';
import { PopPressable as Pressable } from '@/components/audio/pop-sound';
import { LevelListScreen } from '@/components/level/LevelListScreen';
import { GameScreen } from '@/components/game/GameScreen';
import { VisualNovelScreen } from '@/components/story/VisualNovelScreen';
import { levels } from '@/data/levels';
import type { StarRating } from '@/engine/scoring';
import {
  loadDraft,
  loadProgress,
  saveDraft,
  saveProgress,
  type ProgressMap,
} from '@/store/progress';

type AppScreen = 'home' | 'story' | 'levels' | 'game';
type StoryReturnScreen = 'home' | 'levels';

const pageMusicSources: Record<AppScreen, AudioSource | null> = {
  home: require('../../assets/audio/background/home.mp3'),
  story: require('../../assets/audio/background/story.mp3'),
  levels: require('../../assets/audio/background/challenges.mp3'),
  game: require('../../assets/audio/background/gameplay.mp3'),
};

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Kesalahan penyimpanan yang tidak diketahui.';
}

export default function HomeScreen() {
  const [progress, setProgress] = useState<ProgressMap>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [selectedLevelId, setSelectedLevelId] = useState<string | null>(null);
  const [appScreen, setAppScreen] = useState<AppScreen>('home');
  const [storyReturnScreen, setStoryReturnScreen] = useState<StoryReturnScreen>('home');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [persistenceError, setPersistenceError] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  useEffect(() => {
    if (loading || loadError) {
      return;
    }

    const source = pageMusicSources[appScreen];
    if (source === null) {
      return;
    }

    const musicPlayer = createAudioPlayer(source);
    musicPlayer.loop = true;
    musicPlayer.volume = 0.7;
    const statusSubscription = musicPlayer.addListener('playbackStatusUpdate', (status) => {
      if (status.error) {
        console.error(`Musik untuk halaman "${appScreen}" gagal diputar: ${status.error}`);
      }
    });
    musicPlayer.play();

    return () => {
      musicPlayer.pause();
      statusSubscription.remove();
      musicPlayer.release();
    };
  }, [appScreen, loadError, loading]);

  useEffect(() => {
    let active = true;

    async function loadSavedData() {
      setLoading(true);
      setLoadError(null);
      try {
        const [savedProgress, ...savedDrafts] = await Promise.all([
          loadProgress(),
          ...levels.map((level) => loadDraft(level.level_id)),
        ]);
        if (!active) {
          return;
        }
        setProgress(savedProgress);
        setDrafts(
          Object.fromEntries(
            levels.flatMap((level, index) => {
              const draft = savedDrafts[index];
              return draft === null || draft === undefined ? [] : [[level.level_id, draft]];
            }),
          ),
        );
      } catch (error) {
        if (active) {
          setLoadError(`Tidak dapat memuat data permainan: ${errorMessage(error)}`);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadSavedData();
    return () => {
      active = false;
    };
  }, [loadAttempt]);

  const handleDraftChange = useCallback((levelId: string, draft: string) => {
    setDrafts((current) => ({ ...current, [levelId]: draft }));
    void saveDraft(levelId, draft).catch((error: unknown) => {
      setPersistenceError(`Tidak dapat menyimpan draf: ${errorMessage(error)}`);
    });
  }, []);

  const handleComplete = useCallback(
    (levelId: string, stars: 1 | 2 | 3) => {
      const currentLevelIndex = levels.findIndex((level) => level.level_id === levelId);
      if (currentLevelIndex < 0) {
        return;
      }

      const previousStars: StarRating = progress[levelId]?.stars ?? 0;
      const nextProgress: ProgressMap = {
        ...progress,
        [levelId]: {
          stars: previousStars > stars ? previousStars : stars,
          unlocked: true,
        },
      };
      const nextLevel = levels[currentLevelIndex + 1];
      if (nextLevel) {
        nextProgress[nextLevel.level_id] = {
          stars: progress[nextLevel.level_id]?.stars ?? 0,
          unlocked: true,
        };
      }

      setProgress(nextProgress);
      void saveProgress(nextProgress).catch((error: unknown) => {
        setPersistenceError(`Tidak dapat menyimpan progres: ${errorMessage(error)}`);
      });
    },
    [progress],
  );

  const startStory = useCallback((returnTo: StoryReturnScreen) => {
    setStoryReturnScreen(returnTo);
    setAppScreen('story');
  }, []);

  const handleStoryComplete = useCallback(() => {
    if (storyReturnScreen === 'home') {
      setSelectedLevelId(levels[0].level_id);
      setAppScreen('game');
      return;
    }

    setAppScreen('levels');
  }, [storyReturnScreen]);

  if (loading) {
    return (
      <View style={styles.messageScreen}>
        <ActivityIndicator color="#177245" />
        <Text style={styles.messageText}>Memuat progres…</Text>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.messageScreen}>
        <Text style={styles.errorTitle}>Penyimpanan belum tersedia</Text>
        <Text style={styles.messageText}>{loadError}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setLoadAttempt((attempt) => attempt + 1)}
          style={styles.retryButton}>
          <Text style={styles.retryButtonText}>Coba lagi</Text>
        </Pressable>
      </View>
    );
  }

  if (appScreen === 'home') {
    return (
      <GameHomeScreen
        onPlay={() => startStory('home')}
        persistenceError={persistenceError}
      />
    );
  }

  if (appScreen === 'story') {
    return (
      <VisualNovelScreen
        onBack={() => setAppScreen(storyReturnScreen)}
        onComplete={handleStoryComplete}
        persistenceError={persistenceError}
      />
    );
  }

  const selectedLevel = levels.find((level) => level.level_id === selectedLevelId);
  if (appScreen === 'game' && selectedLevel) {
    return (
      <GameScreen
        key={selectedLevel.level_id}
        level={selectedLevel}
        initialScript={drafts[selectedLevel.level_id]}
        savedStars={progress[selectedLevel.level_id]?.stars ?? 0}
        persistenceError={persistenceError}
        onBackToLevels={() => {
          setSelectedLevelId(null);
          setAppScreen('levels');
        }}
        onSelectLevel={setSelectedLevelId}
        onComplete={handleComplete}
        onDraftChange={handleDraftChange}
      />
    );
  }

  return (
    <LevelListScreen
      progress={progress}
      persistenceError={persistenceError}
      onSelectLevel={(levelId) => {
        setSelectedLevelId(levelId);
        setAppScreen('game');
      }}
      onReplayStory={() => startStory('levels')}
    />
  );
}

const styles = StyleSheet.create({
  messageScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: '#f7f9f7',
  },
  messageText: {
    color: '#59665f',
    fontSize: 14,
    textAlign: 'center',
  },
  errorTitle: {
    color: '#a32020',
    fontSize: 18,
    fontWeight: '800',
  },
  retryButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#177245',
  },
  retryButtonText: {
    color: '#ffffff',
    fontWeight: '800',
  },
});
