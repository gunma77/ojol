import { useSyncExternalStore } from "react";
import { useColorScheme as useRNColorScheme } from "react-native";

const subscribe = () => () => {};

/**
 * Untuk static rendering di web: bernilai 'light' saat dirender di server,
 * lalu mengikuti skema warna perangkat setelah berjalan di browser.
 */
export function useColorScheme() {
  const hasHydrated = useSyncExternalStore(
    subscribe,
    () => true, // di browser
    () => false, // saat static rendering
  );
  const colorScheme = useRNColorScheme();

  return hasHydrated ? colorScheme : "light";
}
