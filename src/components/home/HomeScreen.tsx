import {
  Alert,
  BackHandler,
  Image,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { levels } from "@/data/levels";

import { PersistenceErrorNotice } from "../storage/PersistenceErrorNotice";
import { RoadMap } from "../map/RoadMap";
import { PopPressable as Pressable } from "../audio/pop-sound";

interface HomeScreenProps {
  persistenceError: string | null;
  onPlay: () => void;
}

const firstLevel = levels[0];

function showExitPrompt() {
  if (Platform.OS === "android") {
    Alert.alert(
      "Keluar dari game?",
      "Progres yang tersimpan akan tetap aman.",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Keluar",
          style: "destructive",
          onPress: () => BackHandler.exitApp(),
        },
      ],
    );
    return;
  }

  const instructions =
    Platform.OS === "ios"
      ? "Gunakan gestur Beranda atau App Switcher untuk menutup aplikasi."
      : "Tutup tab atau jendela browser untuk keluar dari game.";
  Alert.alert("Keluar dari game", instructions);
}

export function HomeScreen({ persistenceError, onPlay }: HomeScreenProps) {
  const startCoordinate = firstLevel.nodes[firstLevel.start.node];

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
          <View>
            <Text style={styles.brand}>OJOL</Text>
            <Text style={styles.location}>Optimize Journey Ordered Logic</Text>
          </View>
          <PersistenceErrorNotice message={persistenceError} />
        </View>

        <View style={styles.hero}>
          <Image
            source={require("../../../assets/images/icon.png")}
            style={styles.homeIcon}
            resizeMode="contain"
            accessibilityLabel="Ikon driver ojek online"
          />
          <Text style={styles.title}>Jadi Driver Andal di Bandung</Text>
          <Text style={styles.subtitle}>
            Nyalakan motor, jemput makanan, dan antarkan ke mereka yang sudah
            menunggu.
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            onPress={onPlay}
            style={({ pressed }) => [
              styles.playButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.playButtonText}>Mulai perjalanan</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={showExitPrompt}
            style={({ pressed }) => [
              styles.exitButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.exitButtonText}>Keluar</Text>
          </Pressable>
        </View>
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
    backgroundColor: "#f5f8f2bb",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 12,
  },
  topBar: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    color: "#1e2b24",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  location: {
    marginTop: 3,
    color: "#59665f",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 0,
    paddingTop: 8,
  },
  homeIcon: {
    width: 250,
    height: 250,
    marginBottom: 8,
  },
  title: {
    maxWidth: 340,
    marginTop: 0,
    color: "#1e2b24",
    fontSize: 24,
    fontWeight: "900",
    lineHeight: 30,
    textAlign: "center",
  },
  subtitle: {
    maxWidth: 330,
    marginTop: 8,
    color: "#435148",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  actions: {
    gap: 10,
    paddingTop: 12,
  },
  playButton: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: "#177245",
    elevation: 4,
    shadowColor: "#10251d",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
  },
  playButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
  exitButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#52665a",
    backgroundColor: "#ffffffcc",
  },
  exitButtonText: {
    color: "#35453b",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  buttonPressed: {
    opacity: 0.82,
  },
});
