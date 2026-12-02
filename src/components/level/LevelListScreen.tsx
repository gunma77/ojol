import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { levels } from "@/data/levels";
import { isLevelUnlocked } from "@/data/levels/progression";
import type { ProgressMap } from "@/store/progress";

import { PopPressable as Pressable } from "../audio/pop-sound";
import { PersistenceErrorNotice } from "../storage/PersistenceErrorNotice";

interface LevelListScreenProps {
  progress: ProgressMap;
  persistenceError: string | null;
  onSelectLevel: (levelId: string) => void;
  onReplayStory: () => void;
}

const levelThumbnailSources: Partial<Record<string, ImageSourcePropType>> = {
  lvl_01: require("../../../assets/images/challenges/lvl_01.jpg"),
  lvl_02: require("../../../assets/images/challenges/lvl_02.jpg"),
  lvl_03: require("../../../assets/images/challenges/lvl_03.jpg"),
  lvl_04: require("../../../assets/images/challenges/lvl_04.jpg"),
  // lvl_05: require("../../../assets/images/challenges/lvl_05.jpg"),
  // lvl_06: require("../../../assets/images/challenges/lvl_06.jpg"),
};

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
            style={styles.storyButton}
          >
            <Text style={styles.storyButtonText}>Putar ulang cerita</Text>
          </Pressable>
        </View>
        <Text style={styles.title}>Pilih tantangan</Text>
        <Text style={styles.subtitle}>
          Selesaikan satu perjalanan untuk membuka tantangan berikutnya.
        </Text>
        <PersistenceErrorNotice message={persistenceError} />
      </View>
      <FlatList
        contentContainerStyle={styles.list}
        data={levels}
        keyExtractor={(level) => level.level_id}
        renderItem={({ item: level, index }) => {
          const unlocked = isLevelUnlocked(levels, progress, index);
          const stars = progress[level.level_id]?.stars ?? 0;
          const thumbnailSource = levelThumbnailSources[level.level_id];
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
              ]}
            >
              <View style={styles.thumbnail}>
                {thumbnailSource ? (
                  <Image
                    accessibilityLabel={`Gambar ${level.title}`}
                    resizeMode="cover"
                    source={thumbnailSource}
                    style={styles.thumbnailImage}
                  />
                ) : (
                  <>
                    <View style={styles.thumbnailRoadHorizontal} />
                    <View style={styles.thumbnailRoadDiagonal} />
                    <View style={styles.thumbnailMarker}>
                      <Text style={styles.thumbnailMarkerText}>●</Text>
                    </View>
                  </>
                )}
                <View
                  accessible
                  accessibilityLabel={`${stars} dari 3 bintang diperoleh`}
                  style={styles.thumbnailStars}
                >
                  {Array.from({ length: 3 }, (_, starIndex) => (
                    <Text
                      key={starIndex}
                      style={[
                        styles.thumbnailStar,
                        starIndex < stars && styles.thumbnailStarEarned,
                      ]}
                    >
                      {starIndex < stars ? "★" : "☆"}
                    </Text>
                  ))}
                </View>
              </View>
              <View style={styles.levelCardDetails}>
                <View style={styles.levelDetails}>
                  <Text
                    style={[styles.levelTitle, !unlocked && styles.lockedText]}
                  >
                    {level.title}
                  </Text>
                  <Text numberOfLines={2} style={styles.mission}>
                    {level.mission}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.levelAction,
                  !unlocked && styles.levelActionLocked,
                ]}
              >
                <Text style={styles.levelActionText}>
                  {unlocked ? "Mulai" : "Terkunci"}
                </Text>
              </View>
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
    backgroundColor: "#f7f9f7",
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 28,
    paddingBottom: 20,
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  eyebrow: {
    color: "#617269",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.1,
  },
  storyButton: {
    minHeight: 34,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: "#e2eee6",
  },
  storyButtonText: {
    color: "#38634d",
    fontSize: 11,
    fontWeight: "800",
  },
  title: {
    marginTop: 6,
    color: "#1e2b24",
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 7,
    color: "#69766e",
    fontSize: 14,
    lineHeight: 20,
  },
  list: {
    gap: 12,
    paddingBottom: 24,
  },
  levelCard: {
    gap: 12,
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#dce5df",
    backgroundColor: "#ffffff",
  },
  levelCardLocked: {
    backgroundColor: "#f0f3f1",
  },
  levelCardPressed: {
    opacity: 0.8,
  },
  thumbnail: {
    width: "100%",
    aspectRatio: 16 / 9,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: 14,
    backgroundColor: "#e8eee9",
  },
  thumbnailImage: {
    width: "100%",
    height: "100%",
  },
  thumbnailRoadHorizontal: {
    position: "absolute",
    top: "48%",
    left: "-12%",
    width: "125%",
    height: 26,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: "#d3ddd6",
    backgroundColor: "#ffffff",
    transform: [{ rotate: "-12deg" }],
  },
  thumbnailRoadDiagonal: {
    position: "absolute",
    top: "20%",
    left: "42%",
    width: 22,
    height: "130%",
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: "#d3ddd6",
    backgroundColor: "#ffffff",
    transform: [{ rotate: "29deg" }],
  },
  thumbnailMarker: {
    position: "absolute",
    top: "38%",
    left: "55%",
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#ffffff",
    borderRadius: 17,
    backgroundColor: "#177245",
  },
  thumbnailMarkerText: {
    color: "#ffffff",
    fontSize: 12,
    lineHeight: 16,
  },
  thumbnailStars: {
    position: "absolute",
    bottom: 10,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#ffffffdd",
  },
  thumbnailStar: {
    color: "#8a958e",
    fontSize: 17,
    lineHeight: 20,
  },
  thumbnailStarEarned: {
    color: "#e5a900",
  },
  levelCardDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  levelDetails: {
    flex: 1,
    gap: 4,
  },
  levelTitle: {
    color: "#1e2b24",
    fontSize: 15,
    fontWeight: "700",
  },
  mission: {
    color: "#69766e",
    fontSize: 11,
    lineHeight: 15,
  },
  lockedText: {
    color: "#77827b",
  },
  levelAction: {
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#177245",
  },
  levelActionLocked: {
    backgroundColor: "#8a958e",
  },
  levelActionText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "800",
  },
});
