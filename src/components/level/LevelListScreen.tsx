import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { levels } from '@/data/levels';
import { isLevelUnlocked } from '@/data/levels/progression';
import type { ProgressMap } from '@/store/progress';

import { PopPressable as Pressable } from '../audio/pop-sound';
import { PersistenceErrorNotice } from '../storage/PersistenceErrorNotice';

interface LevelListScreenProps {
  progress: ProgressMap;
  persistenceError: string | null;
  onSelectLevel: (levelId: string) => void;
  onReplayStory: () => void;
}

export function LevelListScreen({
  progress,
  persistenceError,
  onSelectLevel,
  onReplayStory,
}: LevelListScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <Text style={styles.eyebrow}>OJOL BANDUNG</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onReplayStory}
            style={styles.storyButton}>
            <Text style={styles.storyButtonText}>Putar ulang cerita</Text>
          </Pressable>
        </View>
        <Text style={styles.title}>Pilih tantangan</Text>
        <Text style={styles.subtitle}>Selesaikan satu perjalanan untuk membuka tantangan berikutnya.</Text>
        <PersistenceErrorNotice message={persistenceError} />
      </View>
      <FlatList
        contentContainerStyle={styles.list}
        data={levels}
        keyExtractor={(level) => level.level_id}
        renderItem={({ item: level, index }) => {
          const unlocked = isLevelUnlocked(levels, progress, index);
          const stars = progress[level.level_id]?.stars ?? 0;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: !unlocked }}
              disabled={!unlocked}
              onPress={() => onSelectLevel(level.level_id)}
              style={({ pressed }) => [
                styles.levelCard,
                !unlocked && styles.levelCardLocked,
                pressed && unlocked && styles.levelCardPressed,
              ]}>
              <View style={styles.levelNumber}>
                <Text style={styles.levelNumberText}>{String(index + 1).padStart(2, '0')}</Text>
              </View>
              <View style={styles.levelDetails}>
                <Text style={[styles.levelTitle, !unlocked && styles.lockedText]}>{level.title}</Text>
                <Text numberOfLines={2} style={styles.mission}>
                  {level.mission}
                </Text>
                <Text style={styles.levelStatus}>
                  {unlocked ? `Bintang: ${stars}/3` : 'Belum terbuka'}
                </Text>
              </View>
              <Text style={styles.levelAction}>{unlocked ? 'Mulai' : 'Terkunci'}</Text>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9f7',
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 28,
    paddingBottom: 20,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  eyebrow: {
    color: '#617269',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  storyButton: {
    minHeight: 34,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#e2eee6',
  },
  storyButtonText: {
    color: '#38634d',
    fontSize: 11,
    fontWeight: '800',
  },
  title: {
    marginTop: 6,
    color: '#1e2b24',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 7,
    color: '#69766e',
    fontSize: 14,
    lineHeight: 20,
  },
  list: {
    gap: 12,
    paddingBottom: 24,
  },
  levelCard: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dce5df',
    backgroundColor: '#ffffff',
  },
  levelCardLocked: {
    backgroundColor: '#f0f3f1',
  },
  levelCardPressed: {
    opacity: 0.8,
  },
  levelNumber: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: '#e2eee6',
  },
  levelNumberText: {
    color: '#38634d',
    fontWeight: '800',
  },
  levelDetails: {
    flex: 1,
    gap: 4,
  },
  levelTitle: {
    color: '#1e2b24',
    fontSize: 15,
    fontWeight: '700',
  },
  mission: {
    color: '#69766e',
    fontSize: 11,
    lineHeight: 15,
  },
  lockedText: {
    color: '#77827b',
  },
  levelStatus: {
    color: '#69766e',
    fontSize: 12,
  },
  levelAction: {
    color: '#177245',
    fontSize: 12,
    fontWeight: '800',
  },
});
