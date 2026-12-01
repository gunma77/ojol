import { useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PersistenceErrorNotice } from '../storage/PersistenceErrorNotice';

interface OnboardingScreenProps {
  onComplete: () => void;
  persistenceError: string | null;
}

const slides = [
  {
    illustration: '🛵',
    title: 'Hari pertama narik',
    description:
      'Pagi itu, kamu menyalakan motor di Alun-Alun Bandung. Baru saja mulai, ponselmu berbunyi: ada penumpang yang harus diantar ke Gedung Merdeka.',
  },
  {
    illustration: '🚦',
    title: 'Penumpang sudah menunggu',
    description:
      'Jalan Asia Afrika terbentang di depanmu. Di simpang, jalan bercabang dan satu belokan keliru bisa membuatmu tersasar. Kamu tarik napas, lalu mencari jalan yang benar.',
  },
  {
    illustration: '🌇',
    title: 'Ini baru awal perjalanan',
    description:
      'Penumpang akhirnya sampai dengan selamat. Belum sempat istirahat, pesanan baru masuk—kali ini rutenya lebih jauh dan simpangnya lebih rumit. Hari ini baru awal perjalananmu jadi driver andalan Bandung.',
  },
];

export function OnboardingScreen({ onComplete, persistenceError }: OnboardingScreenProps) {
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const goToNextSlide = () => {
    if (activeSlide === slides.length - 1) {
      onComplete();
      return;
    }

    scrollRef.current?.scrollTo({ x: (activeSlide + 1) * width, animated: true });
    setActiveSlide((current) => current + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.brand}>OJOL BANDUNG</Text>
        <Pressable accessibilityRole="button" onPress={onComplete} hitSlop={8}>
          <Text style={styles.skipButton}>Lewati</Text>
        </Pressable>
      </View>
      <View style={styles.noticeArea}>
        <PersistenceErrorNotice message={persistenceError} />
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          setActiveSlide(
            Math.min(
              slides.length - 1,
              Math.max(0, Math.round(event.nativeEvent.contentOffset.x / width)),
            ),
          );
        }}>
        {slides.map((slide, index) => (
          <View key={slide.title} style={[styles.slide, { width }]}>
            <View
              accessibilityLabel={slide.illustration}
              style={[styles.illustration, index === 2 && styles.starIllustration]}>
              <Text style={styles.illustrationText}>{slide.illustration}</Text>
            </View>
            <Text style={styles.slideNumber}>CERITA {index + 1} DARI {slides.length}</Text>
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.description}>{slide.description}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View accessibilityLabel={`Cerita ${activeSlide + 1} dari ${slides.length}`} style={styles.dots}>
          {slides.map((slide, index) => (
            <View
              key={slide.title}
              style={[styles.dot, index === activeSlide && styles.activeDot]}
            />
          ))}
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={goToNextSlide}
          style={({ pressed }) => [styles.nextButton, pressed && styles.buttonPressed]}>
          <Text style={styles.nextButtonText}>
            {activeSlide === slides.length - 1 ? 'Mulai narik' : 'Lanjut cerita'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9f7',
  },
  topBar: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  brand: {
    color: '#617269',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  skipButton: {
    color: '#38634d',
    fontSize: 14,
    fontWeight: '700',
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingBottom: 24,
  },
  slides: {
    flex: 1,
  },
  noticeArea: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
  },
  illustration: {
    width: 144,
    height: 144,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    borderRadius: 72,
    backgroundColor: '#e2eee6',
  },
  starIllustration: {
    backgroundColor: '#fff2cc',
  },
  illustrationText: {
    fontSize: 72,
  },
  slideNumber: {
    marginBottom: 10,
    color: '#617269',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    maxWidth: 340,
    color: '#1e2b24',
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
    textAlign: 'center',
  },
  description: {
    maxWidth: 360,
    marginTop: 14,
    color: '#59665f',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  footer: {
    gap: 20,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#cbd5cf',
  },
  activeDot: {
    width: 22,
    backgroundColor: '#177245',
  },
  nextButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    backgroundColor: '#177245',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
});
