import { useCallback, useEffect, useState } from "react";
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { levels } from "@/data/levels";
import { compileProgram } from "@/engine/compiler/compile";
import type { LevelData, RunSummary } from "@/engine/compiler/types";
import type { StarRating } from "@/engine/scoring";
import { scoreResult } from "@/engine/scoring";

import {
  PopPressable as Pressable,
  useGameSoundEffects,
} from "../audio/pop-sound";
import { CodeEditor } from "../editor/CodeEditor";
import { ExternalLink } from "../external-link";
import { RoadMap } from "../map/RoadMap";
import { PersistenceErrorNotice } from "../storage/PersistenceErrorNotice";
import { DraggableBottomSheet } from "./DraggableBottomSheet";

const animationDuration = 520;
const previousLevelOneDefault = "maju(2)\nbelokKanan()\nmaju(1)";

interface GameScreenProps {
  level: LevelData;
  initialScript?: string;
  savedStars: StarRating;
  persistenceError: string | null;
  onBackToLevels: () => void;
  onSelectLevel: (levelId: string) => void;
  onComplete: (levelId: string, stars: 1 | 2 | 3) => void;
  onDraftChange: (levelId: string, draft: string) => void;
}

type StoppedModal = {
  kind: "crash" | "incomplete";
  message: string;
};

export function GameScreen({
  level,
  initialScript,
  savedStars,
  persistenceError,
  onBackToLevels,
  onSelectLevel,
  onComplete,
  onDraftChange,
}: GameScreenProps) {
  const [script, setScript] = useState(
    level.level_id === "lvl_01" && initialScript === previousLevelOneDefault
      ? "maju(1)"
      : (initialScript ?? "maju(1)"),
  );
  const [coordinate, setCoordinate] = useState<[number, number]>(
    level.nodes[level.start.node],
  );
  const [bearing, setBearing] = useState(level.start.bearing);
  const [movementPath, setMovementPath] = useState<[number, number][] | null>(
    null,
  );
  const [errorLine, setErrorLine] = useState<number | null>(null);
  const [syntaxError, setSyntaxError] = useState<{
    line: number;
    message: string;
  } | null>(null);
  const [scoreModal, setScoreModal] = useState<{
    stars: 1 | 2 | 3;
    bestStars: StarRating;
    loc: number;
  } | null>(null);
  const [stoppedModal, setStoppedModal] = useState<StoppedModal | null>(null);
  const [outcome, setOutcome] = useState(
    "Susun langkahnya, lalu jalankan motor untuk melihat rutenya.",
  );
  const [running, setRunning] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [stageHeight, setStageHeight] = useState(0);
  const [runSequence, setRunSequence] = useState(0);
  const [startCountdown, setStartCountdown] = useState(5);
  const [startTransition] = useState(() => new Animated.Value(0));
  const startTransitionScale = startTransition.interpolate({
    inputRange: [0, 1],
    outputRange: [0.94, 1],
  });
  const { playApplause, playCrash, playCountdown } = useGameSoundEffects();
  const currentLevelIndex = levels.findIndex(
    (entry) => entry.level_id === level.level_id,
  );
  const nextLevel = levels[currentLevelIndex + 1] ?? null;
  const threeStarThreshold = level.star_thresholds?.three ?? level.optimal_loc;
  const twoStarThreshold =
    level.star_thresholds?.two ?? Math.ceil(level.optimal_loc * 1.5);
  const twoStarRule =
    threeStarThreshold < twoStarThreshold
      ? `2 bintang untuk ${threeStarThreshold + 1}–${twoStarThreshold} baris`
      : "tantangan ini tidak punya rentang 2 bintang";

  useEffect(() => {
    const timer = setTimeout(() => onDraftChange(level.level_id, script), 350);
    return () => clearTimeout(timer);
  }, [level.level_id, onDraftChange, script]);

  useEffect(() => {
    const animation = Animated.timing(startTransition, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    });
    animation.start();

    return () => animation.stop();
  }, [startTransition]);

  useEffect(() => {
    const timer = setInterval(() => {
      setStartCountdown((countdown) => Math.max(0, countdown - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(playCountdown, 250);
    return () => clearTimeout(timer);
  }, [playCountdown]);

  useEffect(() => {
    if (startCountdown === 1) {
      const animation = Animated.timing(startTransition, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      });
      animation.start();
      return () => animation.stop();
    }

  }, [startCountdown, startTransition]);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
      setSheetExpanded(true);
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false),
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const handleSheetExpansionChange = useCallback(
    (expanded: boolean) => {
      setSheetExpanded(expanded);
      if (!expanded && keyboardVisible) {
        Keyboard.dismiss();
      }
    },
    [keyboardVisible],
  );

  const collapsedSheetHeight = Math.min(
    stageHeight,
    Math.min(190, Math.max(172, stageHeight * 0.32)),
  );
  const expandedSheetHeight = Math.min(
    stageHeight,
    Math.max(
      collapsedSheetHeight,
      Math.min(
        stageHeight * (keyboardVisible ? 0.96 : 0.84),
        stageHeight - (keyboardVisible ? 24 : 100),
      ),
    ),
  );

  const waitForAnimation = (duration: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, duration));

  const runProgram = async () => {
    if (running) {
      return;
    }

    setSheetExpanded(false);
    Keyboard.dismiss();
    setRunning(true);
    setErrorLine(null);
    setSyntaxError(null);
    setStoppedModal(null);
    setScoreModal(null);
    setOutcome("Menjalankan motor…");
    setCoordinate(level.nodes[level.start.node]);
    setBearing(level.start.bearing);
    setMovementPath(null);
    setRunSequence((sequence) => sequence + 1);

    const result = compileProgram(script, level);

    if (!result.ok) {
      setErrorLine(result.error.line > 0 ? result.error.line : null);
      setOutcome(result.error.message);
      setSyntaxError({
        line: result.error.line,
        message: result.error.message,
      });
      Keyboard.dismiss();
      setRunning(false);
      return;
    }

    const stars = scoreResult(result, level);
    if (stars !== 0) {
      onComplete(level.level_id, stars);
    }

    let failedRun: RunSummary | undefined;
    for (const run of result.runs) {
      setCoordinate(level.nodes[level.start.node]);
      setBearing(level.start.bearing);
      setMovementPath(null);

      for (const step of run.trajectory) {
        setBearing(step.bearing);
        if (step.action === 'CRASH') {
          break;
        }
        if (step.action === 'MOVE') {
          setCoordinate(step.coordinate);
          setMovementPath(step.geometry ?? [step.coordinate]);
          await waitForAnimation(animationDuration);
        } else {
          setMovementPath(null);
          await waitForAnimation(300);
        }
      }

      if (run.status !== 'FINISHED' || !run.reachedGoal) {
        failedRun = run;
        break;
      }
    }

    if (failedRun) {
      Keyboard.dismiss();
      setOutcome('');
      const variantLabel = failedRun.reason ?? failedRun.variantId;
      if (failedRun.status === 'LIMIT') {
        setErrorLine(failedRun.limitLine ?? null);
        setStoppedModal(
          `Varian ${variantLabel}: E07 — batas ${level.max_statements ?? 500} statement terlampaui pada baris ${failedRun.limitLine ?? '?'}. Kamu mendapat 0 bintang.`,
        );
      } else if (failedRun.crashed) {
        setStoppedModal({
          kind: "crash",
          message: `DUARRR! Motor menabrak di simpang ${result.finalNode}. Perbaiki langkah pada baris ${result.trajectory.at(-1)?.line ?? 1}, lalu coba lagi.`,
        });
      } else {
        setStoppedModal(
          `Varian ${variantLabel}: motor berhenti di simpang ${failedRun.finalNode}. Kamu mendapat 0 bintang karena belum sampai tujuan.`,
        );
      }
    } else if (result.success && stars !== 0) {
      Keyboard.dismiss();
      setOutcome("");
      setScoreModal({
        stars,
        bestStars: savedStars > stars ? savedStars : stars,
        loc: result.loc,
      });
    } else {
      Keyboard.dismiss();
      setOutcome("");
      setStoppedModal({
        kind: "incomplete",
        message: `Tujuan belum tercapai. Motor berhenti di simpang ${result.finalNode}. Periksa lagi rute yang kamu susun.`,
      });
    }
    setRunning(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoider}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.header, keyboardVisible && styles.headerCompact]}>
          <View style={styles.headerCopy}>
            {!keyboardVisible && (
              <Text style={styles.eyebrow}>OJOL BANDUNG</Text>
            )}
            <Text numberOfLines={2} style={styles.title}>
              {level.title}
            </Text>
          </View>
          <View style={styles.headerActions}>
            <PersistenceErrorNotice message={persistenceError} />
            <Pressable
              accessibilityRole="button"
              disabled={running}
              onPress={() => {
                Keyboard.dismiss();
                onBackToLevels();
              }}
              style={styles.levelTag}
            >
              <Text style={styles.levelTagText}>Daftar tantangan</Text>
            </Pressable>
          </View>
        </View>

        <View
          onLayout={(event) => setStageHeight(event.nativeEvent.layout.height)}
          style={styles.screenStage}
        >
          <View style={styles.mapPanel}>
            <RoadMap
              level={level}
              coordinate={coordinate}
              bearing={bearing}
              movementPath={movementPath}
              runSequence={runSequence}
            />
            <View style={styles.mapBadge}>
              <Text style={styles.mapBadgeText}>
                PETA BANDUNG · TANPA INTERNET
              </Text>
              <ExternalLink
                href="https://www.openstreetmap.org/copyright"
                style={styles.mapAttribution}
              >
                © OpenStreetMap contributors
              </ExternalLink>
            </View>
          </View>

          {stageHeight > 0 && (
            <DraggableBottomSheet
              collapsedHeight={collapsedSheetHeight}
              compactHeader={keyboardVisible}
              expanded={sheetExpanded}
              height={expandedSheetHeight}
              onExpandedChange={handleSheetExpansionChange}
            >
              <View
                style={[
                  styles.editorPanel,
                  keyboardVisible && styles.editorPanelKeyboard,
                ]}
              >
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>
                    Atur langkah perjalanan
                  </Text>
                  {!keyboardVisible && (
                    <Text style={styles.commandHint}>
                      Bisa pakai: maju · belokKanan · belokKiri · putarBalik ·
                      mundur
                    </Text>
                  )}
                </View>
                <View
                  accessibilityLabel={`Tujuan pesanan: ${level.start_label} ke ${level.goal_label}. ${level.mission}`}
                  style={[
                    styles.questCard,
                    keyboardVisible && styles.questCardCompact,
                  ]}
                >
                  {!keyboardVisible && (
                    <Text style={styles.questEyebrow}>TUJUAN PESANAN</Text>
                  )}
                  <Text
                    numberOfLines={keyboardVisible ? 1 : 3}
                    style={[
                      styles.questDescription,
                      keyboardVisible && styles.questDescriptionCompact,
                    ]}
                  >
                    {level.mission}
                  </Text>
                  <View style={styles.routeStops}>
                    <View style={styles.routeStop}>
                      <Text style={styles.routeStopLabel}>JEMPUT</Text>
                      <Text numberOfLines={1} style={styles.routeStopPlace}>
                        {level.start_label}
                      </Text>
                    </View>
                    <View style={styles.routeArrow}>
                      <Text style={styles.routeArrowText}>→</Text>
                    </View>
                    <View style={styles.routeStop}>
                      <Text style={styles.routeStopLabel}>ANTAR KE</Text>
                      <Text numberOfLines={1} style={styles.routeStopPlace}>
                        {level.goal_label}
                      </Text>
                    </View>
                  </View>
                </View>
                <CodeEditor
                  value={script}
                  onChangeText={setScript}
                  errorLine={errorLine}
                  editable={!running}
                />
                {!keyboardVisible && outcome.length > 0 && (
                  <Text accessibilityLiveRegion="polite" style={styles.outcome}>
                    {outcome}
                  </Text>
                )}
                {!keyboardVisible && (
                  <Text style={styles.starHint}>
                    Harus sampai tujuan dulu: 3 bintang untuk{" "}
                    {threeStarThreshold} baris atau kurang, {twoStarRule}, dan 1
                    bintang jika lebih dari {twoStarThreshold} baris. Kalau
                    belum sampai atau menabrak, dapat 0.
                  </Text>
                )}
                <Pressable
                  accessibilityRole="button"
                  disabled={running}
                  onPress={runProgram}
                  style={({ pressed }) => [
                    styles.runButton,
                    running && styles.runButtonDisabled,
                    pressed && !running && styles.runButtonPressed,
                  ]}
                >
                  <Text style={styles.runButtonText}>
                    {running ? "Motor sedang berjalan…" : "Jalankan motor"}
                  </Text>
                </Pressable>
              </View>
            </DraggableBottomSheet>
          )}
        </View>
      </KeyboardAvoidingView>
      {startCountdown > 0 && (
        <Animated.View
          accessibilityRole="alert"
          style={[styles.startTransitionOverlay, { opacity: startTransition }]}
        >
          <Animated.View
            style={[
              styles.startTransitionCard,
              { transform: [{ scale: startTransitionScale }] },
            ]}
          >
            <Text style={styles.startTransitionEyebrow}>TANTANGAN DIMULAI</Text>
            <Text style={styles.startTransitionTitle}>{level.title}</Text>
            <Text
              accessibilityLiveRegion="polite"
              style={styles.startTransitionCountdown}
            >
              {startCountdown}
            </Text>
            <Text style={styles.startTransitionCountdownHint}>
              detik lagi permainan dimulai
            </Text>
            <View style={styles.startTransitionDivider} />
            <View style={styles.startTransitionSteps}>
              <View style={styles.startTransitionStep}>
                <Text style={styles.startTransitionStepNumber}>1</Text>
                <Text style={styles.startTransitionStepText}>
                  Susun rute di editor kode
                </Text>
              </View>
              <View style={styles.startTransitionStep}>
                <Text style={styles.startTransitionStepNumber}>2</Text>
                <Text style={styles.startTransitionStepText}>
                  Tekan “Jalankan motor” untuk mencoba
                </Text>
              </View>
            </View>
          </Animated.View>
        </Animated.View>
      )}
      <Modal
        animationType="fade"
        onRequestClose={() => setSyntaxError(null)}
        transparent
        visible={syntaxError !== null}
      >
        <View style={styles.modalBackdrop}>
          <View accessibilityRole="alert" style={styles.errorModal}>
            <Text style={styles.errorTitle}>Ada yang perlu dibenahi</Text>
            <Text style={styles.errorLineText}>
              {syntaxError?.line ? `Baris ${syntaxError.line}` : "Bagian awal"}
            </Text>
            <Text style={styles.errorMessage}>{syntaxError?.message}</Text>
            <Text style={styles.errorMessage}>
              Langkah belum bisa dijalankan, jadi belum ada bintang.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSyntaxError(null)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Perbaiki skrip</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      <Modal
        animationType="fade"
        onRequestClose={() => setStoppedModal(null)}
        transparent
        visible={stoppedModal !== null}
      >
        <View style={styles.modalBackdrop}>
          <View
            accessibilityRole="alert"
            style={[
              styles.scoreModal,
              stoppedModal?.kind === "crash" && styles.crashModal,
            ]}
          >
            {stoppedModal?.kind === "crash" && (
              <View pointerEvents="none" style={styles.policeLine}>
                <View style={styles.policeLineStripe} />
                <Text style={styles.policeLineText}>
                  GARIS POLISI • DILARANG MELINTAS
                </Text>
                <View style={styles.policeLineStripe} />
              </View>
            )}
            <Text style={styles.scoreTitle}>
              {stoppedModal?.kind === "crash"
                ? "Waduh, motor menabrak!"
                : "Perjalanan belum selesai"}
            </Text>
            <Text style={styles.stoppedMessage}>{stoppedModal?.message}</Text>
            <View style={styles.resultActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setStoppedModal(null);
                  Keyboard.dismiss();
                  onBackToLevels();
                }}
                style={[styles.actionButton, styles.secondaryAction]}
              >
                <Text style={styles.secondaryActionText}>Daftar tantangan</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => setStoppedModal(null)}
                style={[styles.actionButton, styles.primaryAction]}
              >
                <Text style={styles.primaryActionText}>Edit lagi</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        animationType="fade"
        onRequestClose={() => setScoreModal(null)}
        transparent
        visible={scoreModal !== null}
      >
        <View style={styles.modalBackdrop}>
          <View accessibilityRole="alert" style={styles.scoreModal}>
            <Text style={styles.scoreTitle}>Tujuan tercapai!</Text>
            <Text
              accessibilityLabel={`${scoreModal?.stars ?? 0} dari 3 bintang`}
              style={styles.scoreStars}
            >
              {Array.from({ length: 3 }, (_, index) =>
                index < (scoreModal?.stars ?? 0) ? "★" : "☆",
              ).join(" ")}
            </Text>
            <Text style={styles.scoreSummary}>
              Bintang terbaik: {scoreModal?.bestStars ?? 0}/3
            </Text>
            <Text style={styles.scoreDetails}>
              Rute selesai dalam {scoreModal?.loc} baris perintah.
            </Text>
            <View style={styles.resultActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setScoreModal(null);
                  Keyboard.dismiss();
                  onBackToLevels();
                }}
                style={[styles.actionButton, styles.secondaryAction]}
              >
                <Text style={styles.secondaryActionText}>Daftar tantangan</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => setScoreModal(null)}
                style={[styles.actionButton, styles.secondaryAction]}
              >
                <Text style={styles.secondaryActionText}>Edit lagi</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: nextLevel === null }}
                disabled={nextLevel === null}
                onPress={() => {
                  if (!nextLevel) {
                    return;
                  }
                  setScoreModal(null);
                  Keyboard.dismiss();
                  onSelectLevel(nextLevel.level_id);
                }}
                style={[
                  styles.actionButton,
                  styles.primaryAction,
                  nextLevel === null && styles.disabledAction,
                ]}
              >
                <Text style={styles.primaryActionText}>
                  {nextLevel ? "Tantangan berikutnya" : "Tantangan akhir"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f7f9f7",
  },
  keyboardAvoider: {
    flex: 1,
    paddingBottom: 4,
  },
  header: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  headerCompact: {
    minHeight: 44,
    paddingVertical: 4,
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  eyebrow: {
    color: "#617269",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.1,
  },
  title: {
    maxWidth: 250,
    marginTop: 3,
    color: "#1e2b24",
    fontSize: 16,
    fontWeight: "800",
  },
  levelTag: {
    minHeight: 40,
    justifyContent: "center",
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 6,
    backgroundColor: "#e2eee6",
  },
  levelTagText: {
    color: "#38634d",
    fontSize: 11,
    fontWeight: "800",
  },
  screenStage: {
    flex: 1,
    minHeight: 0,
    position: "relative",
  },
  mapPanel: {
    flex: 1,
    minHeight: 80,
    marginHorizontal: 16,
    marginBottom: 8,
    overflow: "hidden",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#dce5df",
    backgroundColor: "#edf2ee",
  },
  mapBadge: {
    position: "absolute",
    left: 10,
    top: 10,
    gap: 3,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: "#ffffffdd",
  },
  mapBadgeText: {
    color: "#48584e",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  mapAttribution: {
    color: "#59665f",
    fontSize: 9,
    fontWeight: "600",
  },
  editorPanel: {
    flex: 1,
    minHeight: 0,
    flexShrink: 1,
    gap: 8,
    paddingTop: 13,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  editorPanelKeyboard: {
    flex: 1,
    paddingTop: 7,
    gap: 5,
  },
  sectionHeader: {
    gap: 3,
  },
  sectionTitle: {
    color: "#1e2b24",
    fontSize: 16,
    fontWeight: "800",
  },
  questCard: {
    gap: 8,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#cddfd2",
    backgroundColor: "#eaf3ed",
  },
  questCardCompact: {
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
  },
  questEyebrow: {
    color: "#177245",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.9,
  },
  questDescription: {
    color: "#1e2b24",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18,
  },
  questDescriptionCompact: {
    color: "#59665f",
    fontSize: 11,
    fontWeight: "600",
    lineHeight: 15,
  },
  routeStops: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#d3e2d7",
  },
  routeStop: {
    flex: 1,
    gap: 2,
  },
  routeStopLabel: {
    color: "#69766e",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  routeStopPlace: {
    color: "#26332d",
    fontSize: 11,
    fontWeight: "700",
  },
  routeArrow: {
    width: 26,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    backgroundColor: "#ffffff",
  },
  routeArrowText: {
    color: "#177245",
    fontSize: 16,
    fontWeight: "800",
  },
  commandHint: {
    color: "#69766e",
    fontSize: 10,
  },
  starHint: {
    color: "#59665f",
    fontSize: 10,
    lineHeight: 14,
  },
  outcome: {
    minHeight: 24,
    color: "#435148",
    fontSize: 12,
    lineHeight: 17,
  },
  runButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#177245",
  },
  runButtonDisabled: {
    backgroundColor: "#84968b",
  },
  runButtonPressed: {
    opacity: 0.85,
  },
  runButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "800",
  },
  startTransitionOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 20,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#111827ed",
  },
  startTransitionCard: {
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 24,
    paddingVertical: 28,
    borderRadius: 22,
    backgroundColor: "#f8fafc",
    elevation: 16,
  },
  startTransitionEyebrow: {
    overflow: "hidden",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#e5f3e9",
    color: "#177245",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
  startTransitionTitle: {
    color: "#18212b",
    fontSize: 24,
    fontWeight: "900",
    textAlign: "center",
  },
  startTransitionCountdown: {
    color: "#177245",
    fontSize: 68,
    fontWeight: "900",
    fontVariant: ["tabular-nums"],
    lineHeight: 76,
    textAlign: "center",
  },
  startTransitionCountdownHint: {
    marginTop: -12,
    color: "#59636e",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
  },
  startTransitionDivider: {
    width: "100%",
    height: 1,
    marginVertical: 2,
    backgroundColor: "#e1e6eb",
  },
  startTransitionSteps: {
    width: "100%",
    gap: 12,
  },
  startTransitionStep: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  startTransitionStepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#177245",
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "900",
    lineHeight: 30,
    textAlign: "center",
  },
  startTransitionStepText: {
    flex: 1,
    color: "#29323b",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#10251dcc",
  },
  errorModal: {
    gap: 10,
    padding: 20,
    borderRadius: 18,
    backgroundColor: "#ffffff",
  },
  scoreModal: {
    alignItems: "center",
    gap: 10,
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#ffffff",
  },
  crashModal: {
    borderWidth: 3,
    borderColor: "#29220b",
    backgroundColor: "#ffffff",
  },
  policeLine: {
    width: "100%",
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 5,
    paddingHorizontal: 9,
    borderTopWidth: 3,
    borderBottomWidth: 3,
    borderColor: "#252015",
    backgroundColor: "#f6c900",
  },
  policeLineStripe: {
    width: 8,
    height: 26,
    backgroundColor: "#252015",
    transform: [{ skewX: "-22deg" }],
  },
  policeLineText: {
    flexShrink: 1,
    color: "#252015",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.6,
    textAlign: "center",
  },
  scoreTitle: {
    color: "#1e2b24",
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
  scoreStars: {
    color: "#f0a000",
    fontSize: 38,
    fontWeight: "800",
    letterSpacing: 2,
  },
  scoreSummary: {
    color: "#38634d",
    fontSize: 16,
    fontWeight: "800",
  },
  scoreDetails: {
    color: "#69766e",
    fontSize: 12,
    textAlign: "center",
  },
  stoppedMessage: {
    color: "#435148",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },
  errorTitle: {
    color: "#a32020",
    fontSize: 20,
    fontWeight: "800",
  },
  errorLineText: {
    color: "#59665f",
    fontSize: 13,
    fontWeight: "700",
  },
  errorMessage: {
    color: "#263238",
    fontSize: 15,
    lineHeight: 22,
  },
  closeButton: {
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#177245",
  },
  closeButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "800",
  },
  resultActions: {
    width: "100%",
    flexDirection: "row",
    gap: 7,
    marginTop: 4,
  },
  actionButton: {
    minHeight: 50,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
    borderRadius: 11,
  },
  secondaryAction: {
    backgroundColor: "#e2eee6",
  },
  primaryAction: {
    backgroundColor: "#177245",
  },
  disabledAction: {
    backgroundColor: "#84968b",
  },
  secondaryActionText: {
    color: "#38634d",
    fontSize: 11,
    fontWeight: "800",
    textAlign: "center",
  },
  primaryActionText: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "800",
    textAlign: "center",
  },
});
