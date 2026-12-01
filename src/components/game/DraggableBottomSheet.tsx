import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Animated,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { PopPressable as Pressable } from '../audio/pop-sound';

interface DraggableBottomSheetProps {
  children: ReactNode;
  height: number;
  collapsedHeight: number;
  expanded: boolean;
  compactHeader?: boolean;
  onExpandedChange: (expanded: boolean) => void;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function DraggableBottomSheet({
  children,
  height,
  collapsedHeight,
  expanded,
  compactHeader = false,
  onExpandedChange,
}: DraggableBottomSheetProps) {
  const maxTranslateY = Math.max(0, height - collapsedHeight);
  const [translateY] = useState(
    () => new Animated.Value(expanded ? 0 : maxTranslateY),
  );

  useEffect(() => {
    const animation = Animated.spring(translateY, {
      toValue: expanded ? 0 : maxTranslateY,
      damping: 26,
      stiffness: 220,
      mass: 0.9,
      useNativeDriver: true,
    });
    animation.start();

    return () => animation.stop();
  }, [expanded, maxTranslateY, translateY]);

  const panResponder = useMemo(
    () => {
      let dragStartY = 0;
      return PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dy) > 5 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onMoveShouldSetPanResponderCapture: (_, gesture) =>
          Math.abs(gesture.dy) > 5 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderGrant: () => {
          translateY.stopAnimation((value) => {
            dragStartY = value;
          });
        },
        onPanResponderMove: (_, gesture) => {
          translateY.setValue(clamp(dragStartY + gesture.dy, 0, maxTranslateY));
        },
        onPanResponderRelease: (_, gesture) => {
          const currentPosition = clamp(
            dragStartY + gesture.dy,
            0,
            maxTranslateY,
          );
          const nextExpanded =
            gesture.vy < -0.45
              ? true
              : gesture.vy > 0.45
                ? false
                : currentPosition < maxTranslateY / 2;
          onExpandedChange(nextExpanded);
          Animated.spring(translateY, {
            toValue: nextExpanded ? 0 : maxTranslateY,
            damping: 26,
            stiffness: 220,
            mass: 0.9,
            useNativeDriver: true,
          }).start();
        },
        onPanResponderTerminationRequest: () => false,
        onShouldBlockNativeResponder: () => true,
      });
    },
    [maxTranslateY, onExpandedChange, translateY],
  );

  return (
    <Animated.View
      style={[
        styles.sheet,
        {
          height,
          transform: [{ translateY }],
        },
      ]}>
      <View style={styles.dragArea} {...panResponder.panHandlers}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded }}
          onPress={() => onExpandedChange(!expanded)}
          style={styles.headerButton}>
          <View style={styles.handle} />
          <View style={styles.headerRow}>
            <View>
              {!compactHeader && <Text style={styles.eyebrow}>PESANAN HARI INI</Text>}
              <Text style={styles.title}>Tujuan & kode perjalanan</Text>
            </View>
            <Text style={styles.chevron}>{expanded ? '⌄' : '⌃'}</Text>
          </View>
          {!compactHeader && (
            <Text style={styles.hint}>
              {expanded ? 'Tarik panel ke bawah untuk melihat peta' : 'Tarik ke atas untuk membuka'}
            </Text>
          )}
        </Pressable>
      </View>
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 10,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: '#dce5df',
    backgroundColor: '#ffffff',
    elevation: 18,
    shadowColor: '#10251d',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  dragArea: {
    paddingHorizontal: 18,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  headerButton: {
    paddingBottom: 8,
  },
  handle: {
    width: 40,
    height: 4,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 9,
    borderRadius: 2,
    backgroundColor: '#b8c5bd',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: '#617269',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  title: {
    marginTop: 2,
    color: '#1e2b24',
    fontSize: 15,
    fontWeight: '800',
  },
  chevron: {
    color: '#38634d',
    fontSize: 22,
    fontWeight: '700',
  },
  hint: {
    marginTop: 3,
    color: '#69766e',
    fontSize: 10,
  },
  content: {
    flex: 1,
    minHeight: 0,
  },
});
