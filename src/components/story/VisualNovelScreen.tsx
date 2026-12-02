import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useEvent } from "expo";
import { createAudioPlayer } from "expo-audio";
import type { AudioSource } from "expo-audio";
import { VideoView, useVideoPlayer } from "expo-video";
import { SafeAreaView } from "react-native-safe-area-context";

import { levels } from "@/data/levels";

import { RoadMap } from "../map/RoadMap";
import { PersistenceErrorNotice } from "../storage/PersistenceErrorNotice";
import { PopPressable as Pressable } from "../audio/pop-sound";

interface VisualNovelScreenProps {
  persistenceError: string | null;
  onBack: () => void;
  onComplete: () => void;
}

const firstLevel = levels[0];
const dialogue = [
  "Halo! Aku Kang Asep. Kamu driver baru, ya? Tenang, hari ini kita narik bareng.",
  "Nah, pesanan pertama masuk. Jemput penumpangnya di Alun-Alun Bandung, lalu antar ke Gedung Merdeka.",
  "Kita lewat Jalan Asia Afrika. Perhatikan simpangnya, ya. Kalau salah belok, penumpangnya bisa menunggu lama.",
  "Siap? Sekarang kamu yang pegang setang. Ayo antar penumpang pertama kita!",
];

const dialogueVoiceSources: (AudioSource | null)[] = [
  require("../../../assets/audio/visual-novel/dialogue-01.mp3"),
  require("../../../assets/audio/visual-novel/dialogue-02.mp3"),
  require("../../../assets/audio/visual-novel/dialogue-03.mp3"),
  require("../../../assets/audio/visual-novel/dialogue-04.mp3"),
];

export function VisualNovelScreen({
  persistenceError,
  onBack,
  onComplete,
}: VisualNovelScreenProps) {
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const finalDialogue = dialogueIndex === dialogue.length - 1;
  const startCoordinate = firstLevel.nodes[firstLevel.start.node];
  const player = useVideoPlayer(
    require("../../../assets/videos/homepage-video.mp4"),
    (videoPlayer) => {
      videoPlayer.loop = true;
      videoPlayer.muted = true;
      videoPlayer.play();
    },
  );
  const { status: videoStatus } = useEvent(player, "statusChange", {
    status: player.status,
  });
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    const source = dialogueVoiceSources[dialogueIndex];
    if (source === null) {
      return;
    }

    const dialoguePlayer = createAudioPlayer(source);
    dialoguePlayer.volume = 0.9;
    const statusSubscription = dialoguePlayer.addListener(
      "playbackStatusUpdate",
      (status) => {
        if (status.error) {
          setAudioError(status.error);
        }
      },
    );
    dialoguePlayer.play();

    return () => {
      statusSubscription.remove();
      dialoguePlayer.pause();
      dialoguePlayer.release();
    };
  }, [dialogueIndex]);

  const advanceDialogue = () => {
    if (finalDialogue) {
      onComplete();
      return;
    }

    setDialogueIndex((current) => current + 1);
    setAudioError(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <RoadMap
          level={firstLevel}
          coordinate={startCoordinate}
          bearing={firstLevel.start.bearing}
          movementPath={null}
          runSequence={0}
        />
        <View style={styles.mapVeil} />
      </View>

      <View style={styles.content}>
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            onPress={onBack}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>‹ Kembali</Text>
          </Pressable>
          <Text style={styles.chapter}>PESANAN PERTAMA</Text>
          <PersistenceErrorNotice message={persistenceError} />
        </View>

        <View style={styles.characterScene}>
          <View style={styles.videoFrame}>
            {videoStatus === "readyToPlay" ? (
              <VideoView
                player={player}
                style={styles.video}
                contentFit="contain"
                nativeControls={false}
                surfaceType="textureView"
              />
            ) : (
              <Text style={styles.videoFallbackText}>
                {videoStatus === "error"
                  ? "Video tidak dapat diputar"
                  : "Memuat adegan..."}
              </Text>
            )}
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Kang Asep berkata: ${dialogue[dialogueIndex]}. ${
            finalDialogue
              ? "Ketuk untuk memulai tantangan pertama."
              : "Ketuk untuk lanjut."
          }`}
          onPress={advanceDialogue}
          style={({ pressed }) => [
            styles.dialogueBox,
            pressed && styles.dialoguePressed,
          ]}
        >
          <View style={styles.dialogueHeader}>
            <View>
              <Text style={styles.speakerRole}>DRIVER SENIOR</Text>
              <Text style={styles.speakerName}>Kang Asep</Text>
            </View>
            <Text style={styles.dialogueCount}>
              {String(dialogueIndex + 1).padStart(2, "0")} /{" "}
              {String(dialogue.length).padStart(2, "0")}
            </Text>
          </View>
          <Text style={styles.dialogueText}>{dialogue[dialogueIndex]}</Text>
          {audioError && (
            <Text style={styles.audioErrorText}>
              Suara dialog gagal diputar: {audioError}
            </Text>
          )}
          <View style={styles.dialogueFooter}>
            <Text style={styles.tapHint}>
              {finalDialogue
                ? "KETUK UNTUK MULAI TANTANGAN PERTAMA"
                : "KETUK UNTUK LANJUT"}
            </Text>
            <Text style={styles.nextIcon}>›</Text>
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eaf0e9",
  },
  mapVeil: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#f5f8f2d9",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingBottom: 10,
  },
  topBar: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  backButton: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "#ffffffd9",
  },
  backButtonText: {
    color: "#38634d",
    fontSize: 13,
    fontWeight: "800",
  },
  chapter: {
    color: "#617269",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.8,
  },
  characterScene: {
    flex: 1,
    minHeight: 210,
    maxHeight: 350,
    alignItems: "center",
    justifyContent: "center",
  },
  videoFrame: {
    width: "100%",
    maxWidth: 360,
    aspectRatio: 16 / 9,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#ffffff",
    backgroundColor: "#ffffff",
    elevation: 4,
    shadowColor: "#10251d",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
  },
  video: {
    width: "100%",
    height: "100%",
  },
  locationTag: {
    position: "absolute",
    right: 8,
    bottom: 14,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#ffffffed",
  },
  videoFallbackText: {
    color: "#59665f",
    fontSize: 12,
    fontWeight: "700",
  },
  locationText: {
    color: "#38634d",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.7,
  },
  dialogueBox: {
    gap: 12,
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#dce5df",
    backgroundColor: "#ffffff",
    elevation: 5,
    shadowColor: "#10251d",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  dialoguePressed: {
    opacity: 0.9,
  },
  dialogueHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  speakerRole: {
    color: "#177245",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },
  speakerName: {
    marginTop: 2,
    color: "#1e2b24",
    fontSize: 18,
    fontWeight: "900",
  },
  dialogueCount: {
    color: "#69766e",
    fontSize: 11,
    fontWeight: "800",
  },
  dialogueText: {
    color: "#26332d",
    fontSize: 15,
    lineHeight: 22,
  },
  audioErrorText: {
    color: "#a32020",
    fontSize: 11,
    lineHeight: 16,
  },
  dialogueFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: "#e6ece8",
  },
  tapHint: {
    color: "#177245",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.55,
  },
  nextIcon: {
    color: "#177245",
    fontSize: 20,
    fontWeight: "900",
  },
});
