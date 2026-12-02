import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { PopSoundProvider } from '@/components/audio/pop-sound';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <PopSoundProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </PopSoundProvider>
    </ThemeProvider>
  );
}
